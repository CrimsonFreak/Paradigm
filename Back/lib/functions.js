const fs = require("fs");
const { Player, Game } = require("./database");
const { getDiscordIdFromToken } = require("./middlewares");



function pingConnection(req, res) {
  res.status(res.locals.userId ? 200 : 401).end();
}

async function authenticate(req, res) {
  const { code, wasGonnaStartGame } = req.body;
  try {
    const discord = await getDiscordIdFromToken('authorization_code', code, res);

    const [player] = await Player.findOrCreate({
      where: { discord },
      defaults: { discord }
    });

    if (wasGonnaStartGame) {
      const game = await Game.create({
        character: wasGonnaStartGame.split("/").at(-1),
      });
      game.setPlayer(player);
    }

    res.status(200).end();
  }
  catch (e) {
    console.log(e)
    res.status(500).end();
  }
}

function getStepForCharacter(req, res) {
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

async function createGame(req, res) {
  const { character } = req.body;

  const player = await Player.findByPk(res.locals.userId, {
    include: [Game],
  });

  if (!player) return res.status(401).send("0");

  const game = await Game.create({ character });
  game.setPlayer(player);

  res.status(200).send(game.id.toString());
}

async function deleteGame(req, res) {
  const { gameId } = req.body;
  const deleted = await Game.destroy({ where: { id: gameId } });
  res.send(deleted.toString());
}

async function getGames(req, res) {
  const { userId } = res.locals;

  const player = await Player.findByPk(userId, {
    include: [Game],
  });

  res.send(player);
}

async function getGame(req, res) {
  const { gameId } = req.body;

  const game = await Game.findByPk(gameId);

  if (!game?.path) return res.status(405).end();

  const numPath = [...game.path];
  game.path = [];
  let prevChoice = {};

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