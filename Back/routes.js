const router = require("express").Router();
const axios = require("axios");
const cors = require("cors");
const fs = require("fs");
const { Player, Game } = require("./database");
const headers = {
  'Content-Type': 'application/x-www-form-urlencoded',
};
const client_id = "1016363984489820160";
const client_secret = "kDV771WJiltGGSYSQIcz2KcNjYalIkUw";

class UniqueKeyValueStore {
  constructor() {
    this.keyValueStore = {};
    this.valueKeyStore = {};
  }

  set(key, value) {
    if (this.valueKeyStore.hasOwnProperty(value)) {
      const oldKey = this.valueKeyStore[value];
      delete this.valueKeyStore[value];
      delete this.keyValueStore[oldKey];
    }

    // Set the new key-value pair
    this.keyValueStore[key] = value;
    this.valueKeyStore[value] = key;
  }

  get(key) {
    return this.keyValueStore[key];
  }

  getByValue(value) {
    return this.valueKeyStore[value];
  }

  getAllKeys() {
    return Object.keys(this.keyValueStore);
  }

  getAllValues() {
    return Object.values(this.keyValueStore);
  }
}

const sessions = new UniqueKeyValueStore();

function generateRandomString() {
  const characters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let randomString = '';

  for (let i = 0; i < 16; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    randomString += characters.charAt(randomIndex);
  }

  return randomString;
}

router.use(cors({ credentials: true, origin: "http://localhost:5173" }));
router.use(async (req, res, next) => {
  try {
    if (req.cookies?.session && sessions.get(req.cookies.session)) {
      res.locals.userId = sessions.get(req.cookies.session);
    }

    else if (req.cookies?.refresh_token) {
      const data = {
        grant_type: 'refresh_token',
        refresh_token: req.cookies.refresh_token,
        client_id,
        client_secret
      }

      const { data: auth_data } = await axios({
        url: "https://discord.com/api/v10/oauth2/token",
        method: "POST",
        headers,
        data
      });


      const { data: user_data } = await axios({
        url: "https://discord.com/api/v10/users/@me",
        method: "Get",
        headers: {
          ...headers,
          "Authorization": "Bearer " + auth_data.access_token
        },
      });

      res.locals.userId = user_data.id;

      const sessionToken = generateRandomString();
      res.cookie("refresh_token", auth_data.refresh_token, { httpOnly: true, maxAge: 1000 * 60 * 60 * 24 * 7 });
      res.cookie("session", sessionToken, { httpOnly: true });

      sessions.set(sessionToken, user_data.id);
    }
  } catch {

  }
  next();
});

router.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

router.get("/", (req, res) => {
  res.end();
});

router.get("/connected", (req, res) => {
  res.status(res.locals.userId ? 200 : 401).end();
});

router.post("/auth", async (req, res) => {
  const { code, wasGonnaStartGame } = req.body;
  const data = {
    grant_type: 'authorization_code',
    redirect_uri: "http://localhost:5173/auth",
    code,
    client_id,
    client_secret
  }
  try {
    const { data: auth_data } = await axios({
      url: "https://discord.com/api/v10/oauth2/token",
      method: "POST",
      headers,
      data
    });

    const { data: user_data } = await axios({
      url: "https://discord.com/api/v10/users/@me",
      method: "Get",
      headers: {
        ...headers,
        "Authorization": "Bearer " + auth_data.access_token
      },
    });

    const [player] = await Player.findOrCreate({
      where: { discord: user_data.id },
      defaults: { discord: user_data.id }
    });

    let game;
    if (wasGonnaStartGame) {
      game = await Game.create({
        character: wasGonnaStartGame.split("/").at(-1),
      });
      game.setPlayer(player);
    }

    res.cookie("refresh_token", auth_data.refresh_token, { httpOnly: true, maxAge: 1000 * 60 * 60 * 24 * 7  });
    res.cookie("session", "abc", { httpOnly: true });

    res.status(200).end();
  }
  catch (e) {
    console.log(e);
    res.status(500).end();
  }
});

router.get("/characters/:character/:step", (req, res) => {
  const choices = require(`./characters/${req.params.character}/data/${req.params.step}.js`);
  const text = fs.readFileSync(`./characters/${req.params.character}/text/${req.params.step}.md`).toString().split("# SPLIT");
  res.send({ choices, text, stepIndex: req.params.step });
});

router.post("/create-game", async (req, res) => {
  const { character } = req.body;

  const player = await Player.findByPk(res.locals.userId, {
    include: [Game],
  });

  if (!player) return res.status(401).send("0");

  const game = await Game.create({ character });
  game.setPlayer(player);

  res.status(200).send(game.id.toString());
})

router.post("/get-games", async (req, res) => {
  const { userId } = res.locals;

  const player = await Player.findByPk(userId, {
    include: [Game],
  });

  res.send(player);
})

router.post("/get-progress", async (req, res) => {
  const { gameId } = req.body;

  const game = await Game.findByPk(gameId);

  if (!game?.path) return res.status(405).end();

  game.path = game.path.map((choiceIndex, stepIndex) => {
    const choices = require(`./characters/${game.character.split(" ")[0]}/data/${stepIndex}.js`);
    return choices[choiceIndex];
  });

  res.send(game);
})

router.post("/set-progress", async (req, res) => {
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
});

module.exports = router;