const fs = require("fs");
const { Player, Game } = require("./database");
const { getDiscordIdFromToken } = require("./middlewares");

/**
 * Since cookies are httpOnly, and no data is stored on the client, 
 * The client needs to ping to know if it's connected or not.
 */
function pingConnection(req, res) {
  res.status(res.locals.userId ? 200 : 401).end();
}

/**
 * Doesn't return a body, only credentials as session and refresh_token cookies (as well as session storage on server, but that's the helper's job).
 */
async function authenticate(req, res) {
  const { code } = req.body;
  try {
    const discord = await getDiscordIdFromToken('authorization_code', code, res);
    if (discord) res.status(200).end();
    else throw "Tokens were not set."
  }
  catch (e) {
    console.log(e)
    res.status(500).end();
  }
}

/**
 * 
 * Looks complicated, but is in fact simple
 * The basic principle is that for each answer (yield) there might be different response texts
 * But the whole text doesn't systematically change, most of the time, part of the text is still common to each yield
 * So here's the deal
 * 
 * - Get choice set for step
 * - Get common text that comes BEFORE the yield-specific text
 * - Get yield-specific text
 * - Get common text that comes AFTER the yield-specific text
 * - Concat all texts and send as array, splitted on (#### ) h4
 * @returns {{choices:choice[], text:string[], stepIndex: number}}
 */
function getStepForCharacter(req, res) {
  try {
    const { step, character } = req.params;
    const { choice } = req.query;
    const { lang } = res.locals;
    const choices = require(`../characters/${character}/data/${step}.js`);

    const pathString = `./characters/${character}/text/${lang}/${step}`;

    const commonTextPathBefore = `${pathString}-cb.md`;
    const commonTextPathAfter = `${pathString}-ca.md`;
    const commonBeforeExists = fs.existsSync(commonTextPathBefore);
    const commonAfterExists = fs.existsSync(commonTextPathAfter);

    const textBefore = commonBeforeExists ? fs.readFileSync(commonTextPathBefore).toString() : "";
    const textAfter = commonAfterExists ? fs.readFileSync(commonTextPathAfter).toString() : "";

    console.log(textAfter);

    const actualText = fs.readFileSync(`${pathString}-${choice}.md`).toString();

    const fullText = (textBefore + actualText + textAfter)
      .split("#### ")
      .map(t => "#### " + t);
    fullText.shift();

    res.send({ choices, text: fullText, stepIndex: step });
  }
  catch (e) {
    console.log(e);
    res.status(500).end();
  }
}

/**
 * 
 * @param {{body:{character: string}}} req
 * @param {{data: number}} res 
 * @returns 
 */
async function createGame(req, res) {
  try {
    const { character } = req.body;

    const player = await Player.findByPk(res.locals.userId, {
      include: [Game],
    });

    if (!player) return res.status(401).send("0");

    const game = await Game.create({ character });
    game.setPlayer(player);

    res.status(200).send(game.id.toString());
  }
  catch (e) {
    console.log(e);
    res.status(500).end();
  }
}
/**
 * 
 * @param {{body:{gameId: number}}} req
 * @param {{data: number}} res 
 * @returns 
 */
async function deleteGame(req, res) {
  try {
    const { gameId } = req.body;
    const deleted = await Game.destroy({ where: { id: gameId } });
    res.send(deleted.toString());
  }
  catch (e) {
    console.log(e);
    res.status(500).end();
  }
}

/**
 * 
 * @param {Request} req
 * @param {{data: {
 *  discord: snowflake,
 *  games: Game[]
 * }} res 
 * @returns 
 */
async function getGames(req, res) {
  try {
    const { userId } = res.locals;

    const player = await Player.findByPk(userId, {
      include: [Game],
    });

    res.send(player);
  }
  catch (e) {
    console.log(e);
    res.status(500).end();
  }
}

/**
 * 
 * @param {{body:{character: string}}} req
 * @param {{data: Game}} res 
 * @returns 
 */
async function getGame(req, res) {
  try {
    const { gameId } = req.body;

    const game = await Game.findByPk(gameId);

    if (!game?.path) return res.status(405).end();

    const numPath = [...game.path];
    game.path = [];
    let prevChoice = {};

    /**
     * I've done this in case choices might differ in function of the previous yield.
     * For now it doesn't appear to be needed, but it's there in case it's needed, and it still serves it's purpose 
     * In the current case (single choice set per step)
     */
    for (let stepIndex = 0; stepIndex < numPath.length; stepIndex++) {
      const choiceIndex = numPath[stepIndex];
      const prevYields = stepIndex == 0
        ? 0
        : prevChoice.yields;
      console.log(prevChoice)
      const choices = require(`../characters/${game.character.split(" ")[0]}/data/${stepIndex}.js`);
      game.path.push(choices[choiceIndex]);
      prevChoice = choices[choiceIndex];
    }

    res.send(game);
  }
  catch (e) {
    console.log(e)
    res.status(500).end();
  }
}

/**
 * 
 */
async function setProgress(req, res) {
  try {
    const { gameId, selectedAns } = req.body;
    const game = await Game.findByPk(gameId);
    game.set({ path: [...game.path, selectedAns.index] });
    await game.save();
    res.end();
  }
  catch (e) {
    console.log(e);
    res.status(500).end();
  }
}


module.exports = {
  pingConnection,
  authenticate,
  getStepForCharacter,
  createGame,
  deleteGame,
  getGames,
  getGame,
  setProgress
}