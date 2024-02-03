const fs = require("fs");
const axios = require("axios");
const { Player, Game } = require("./database");
const { getDiscordIdFromToken } = require("./middlewares");

function generateRandomString() {
  const characters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let randomString = '';

  for (let i = 0; i < 16; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    randomString += characters.charAt(randomIndex);
  }

  return randomString;
}

function pingConnection(req, res) {
  res.status(res.locals.userId ? 200 : 401).end();
}

async function authenticate(req, res) {
  const { code, wasGonnaStartGame } = req.body;
  try {
    const discord = getDiscordIdFromToken('authorization_code', code, res)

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
    console.log(e);
    res.status(500).end();
  }
}

function getStepForCharacter(req, res) {
  const choices = require(`../characters/${req.params.character}/data/${req.params.step}.js`);
  const text = fs.readFileSync(`../characters/${req.params.character}/text/${req.params.step}.md`).toString().split("# SPLIT");
  res.send({ choices, text, stepIndex: req.params.step });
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

  game.path = game.path.map((choiceIndex, stepIndex) => {
    const choices = require(`./characters/${game.character.split(" ")[0]}/data/${stepIndex}.js`);
    return choices[choiceIndex];
  });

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
  generateRandomString,
  pingConnection,
  authenticate,
  getStepForCharacter,
  createGame,
  getGames,
  getGame,
  setProgress
}