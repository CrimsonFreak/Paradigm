import axios from "axios";
axios.defaults.withCredentials = true;

async function ping() {
  try {
    const res = await axios.get("http://localhost:4100/connected");
    return res.status == 200;
  } catch {
    return false
  }
}

async function getProgress(gameId) {
  try {
    const res = await axios.post("http://localhost:4100/get-progress", { gameId });
    return res.data;
  } catch {
    return null
  }
}

async function setProgress(gameId, selectedAns) {
  axios.post("http://localhost:4100/set-progress", { gameId, selectedAns });
}

async function getStepForChar(characterFullName, step) {
  try {
    const res = await axios.get(`http://localhost:4100/characters/${characterFullName.split(" ")[0]}/${step}`);
    return res.data;
  } catch (e) {
    console.log(e);
    return {}
  }
}


async function getUserData(code, refresh, wasGonnaStartGame) {
  try {
    const res = await axios.post("http://localhost:4100/auth", { code, refresh, wasGonnaStartGame })
    return res.data;
  } catch {
    return null
  }
}

async function getGames(userId) {
  try {
    const res = await axios.post("http://localhost:4100/get-games", { userId })
    return res.data;
  } catch {
    return null
  }
}

async function createGame(character) {
  try {
    const res = await axios.post("http://localhost:4100/create-game", { character })
    return res.data;
  } catch {
    return null
  }
}

export {
  getProgress,
  setProgress,
  getStepForChar,
  getUserData,
  getGames,
  createGame, 
  ping
}