import axios from "axios";
const { VITE_ROOT_URL } = import.meta.env;
axios.defaults.withCredentials = true;
axios.defaults.headers.common["X-Locale"] = navigator.language;

console.log(VITE_ROOT_URL)

async function ping() {
  try {
    const res = await axios.get(VITE_ROOT_URL + "/connected");
    return res.status == 200;
  } catch {
    return false
  }
}

async function shellCommand(command) {
  const res = await axios.post(VITE_ROOT_URL + "/ShellCommand", { command });
  return res.data;
}

async function getProgress(gameId) {
  try {
    const res = await axios.post(VITE_ROOT_URL + "/get-progress", { gameId });
    return res.data;
  } catch {
    return null
  }
}

async function setProgress(gameId, selectedAns) {
  axios.post(VITE_ROOT_URL + "/set-progress", { gameId, selectedAns });
}

async function getStepForChar(characterFullName, step, yields) {
  try {
    const res = await axios.get(`${VITE_ROOT_URL}/characters/${characterFullName.split(" ")[0]}/${step}?choice=${yields}`);
    return res.data;
  } catch (e) {
    console.log(e);
    return {}
  }
}


async function getUserData(code, refresh, wasGonnaStartGame) {
  try {
    const res = await axios.post(VITE_ROOT_URL + "/auth", { code, refresh, wasGonnaStartGame })
    return res.data;
  } catch {
    return null
  }
}

async function getGames(userId) {
  try {
    const res = await axios.post(VITE_ROOT_URL + "/get-games", { userId })
    return res.data;
  } catch {
    return null
  }
}

async function createGame(character) {
  try {
    if(!character) return null;
    const res = await axios.post(VITE_ROOT_URL + "/create-game", { character })
    return res.data;
  } catch {
    return null
  }
}

async function deleteGame(gameId) {
  try {
    const res = await axios.post(VITE_ROOT_URL + "/delete-game", { gameId })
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
  deleteGame,
  ping,
  shellCommand
}