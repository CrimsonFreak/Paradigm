
require("dotenv").config();
const router = require("express").Router();
const cors = require("cors");
const { authenticateUserFromSessionOrRefresh, logRoute, language } = require("../lib/middlewares");
const { pingConnection, authenticate, getStepForCharacter, createGame, getGames, getGame, setProgress, deleteGame } = require("../lib/functions");

router.use(cors({ origin: process.env.FRONT_URL, credentials: true }));

router.use(language);
router.use(logRoute);
router.use(authenticateUserFromSessionOrRefresh);

router.get("/connected", pingConnection);

router.post("/auth", authenticate);

router.get("/characters/:character/:step", getStepForCharacter);

router.post("/create-game", createGame);
router.post("/delete-game", deleteGame);

router.post("/get-games", getGames);

router.post("/get-progress", getGame)

router.post("/set-progress", setProgress);

module.exports = router;