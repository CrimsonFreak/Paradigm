import axios from "axios";
const { VITE_ROOT_URL } = import.meta.env;

console.log(VITE_ROOT_URL);

async function ping() {
  try {
    const res = await axios.get(VITE_ROOT_URL + "/connected");
    return res.status == 200;
  } catch {
    return false;
  }
}

async function shellCommand(command: string) {
  const res = await axios.post(VITE_ROOT_URL + "/ShellCommand", { command });
  return res.data;
}

async function getProgress(gameId: string) {
  try {
    const res = await axios.post(VITE_ROOT_URL + "/get-progress", { gameId });
    return res.data;
  } catch {
    return null;
  }
}

async function setProgress(gameId: string, selectedAns: any) {
  axios.post(VITE_ROOT_URL + "/set-progress", { gameId, selectedAns });
}

async function getStepForChar(characterFullName: string, step: any, yields: any) {
  try {
    const res = await axios.get(
      `${VITE_ROOT_URL}/characters/${
        characterFullName.split(" ")[0]
      }/${step}?choice=${yields}`
    );
    return res.data;
  } catch (e) {
    console.log(e);
    return {};
  }
}

async function getUserData(code: any, refresh: any, wasGonnaStartGame: any) {
  try {
    const res = await axios.post(VITE_ROOT_URL + "/auth", {
      code,
      refresh,
      wasGonnaStartGame,
    });
    return res.data;
  } catch {
    return null;
  }
}

async function getGames(userId: string) {
  try {
    const res = await axios.post(VITE_ROOT_URL + "/get-games", { userId });
    return res.data;
  } catch {
    return null;
  }
}

async function createGame(character: string) {
  try {
    if (!character) return null;
    const res = await axios.post(VITE_ROOT_URL + "/create-game", { character });
    return res.data;
  } catch {
    return null;
  }
}

async function deleteGame(gameId: string) {
  try {
    const res = await axios.post(VITE_ROOT_URL + "/delete-game", { gameId });
    return res.data;
  } catch {
    return null;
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
  shellCommand,
};
