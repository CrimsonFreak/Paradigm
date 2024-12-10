import {
  Navigate,
  Route,
  Routes,
  useSearchParams
} from "react-router-dom";
import { useEffect, useState } from "react";
import Loading from "./components/Loading";
import Game_Tactics from "./components/game/Game_Tactics";
import translation from "./translations";
import { getUserData } from "./scripts/api_calls";
import { Paradigm } from "./components/Paradigm";
import { Navbar } from "./components/Navbar";
import FooterImage from "./assets/PIED PAGE.svg"
import { Services } from "./components/Services";
import { Journal } from "./components/Journal";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" Component={Paradigm} />
        <Route path="/auth" Component={Auth} />
        <Route path="/services" Component={Services} />
        <Route path="/journal" Component={Journal} />
        <Route path="/tactics" Component={Game_Tactics} />
      </Routes>
      <footer>
        <img src={FooterImage}></img>
      </footer>
    </>
  );
}

function Auth() {
  const [connected, setConnected] = useState(false);
  const [searchParams] = useSearchParams();
  const wasGonnaStartGame = localStorage.getItem("wasGonnaStartGame");
  const code = searchParams.get("code");
  const refresh_token = localStorage.getItem("user");
  useEffect(() => {
    getUserData(code || refresh_token, !!refresh_token, wasGonnaStartGame)
      .then(() => setConnected(true))
      .catch((e) => setConnected(e));
  }, []);

  if (connected) {
    localStorage.removeItem("wasGonnaStartGame");
    return (
      <Navigate to={wasGonnaStartGame ? "/game?gameId=" : "/"} replace={true} />
    );
  } else if (connected === false) return <Loading />;
  else
    return (
      <main>
        {translation.error_connection}
        {connected}
      </main>
    );
}

export default App;
