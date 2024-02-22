
import Logo from "./assets/Paradigm_logo.png";
import { Navigate, Route, Routes, useSearchParams, Link, useLocation } from "react-router-dom";
import Paradigm from './Paradigm';
import Game_Setup from './Game_Setup';
import { useEffect, useState } from "react";
import { getUserData } from "./scripts/apiCalls";
import translation from "./translations";
import Loading from "../Loading";
import Game_Tactics from "./Game_Tactics";

function App() {
  const location = useLocation().pathname;
  return (
    <>
      <div className="head-all">
        <a className="logo" href="/">
          <img src={Logo} alt="" />
        </a>
        <Link to="/" className={location == "/" ? "active" : ""}>{translation.nav_home}</Link>
        <Link to="/game" className={location.includes("/game") ? "active" : ""}>{translation.nav_game}</Link>
        <Link to="/tactics" className={location.includes("/game") ? "active" : ""}>{translation.nav_tactics}</Link>
        <Link to="/fleet" className={location == "/fleet" ? "active" : ""}>{translation.nav_fleet}</Link>
      </div>
      <Routes>
        <Route path="/" Component={Paradigm} />
        <Route path="/auth" Component={Auth} />
        <Route path="/game" Component={Game_Setup} />
        <Route path="/tactics" Component={Game_Tactics} />
      </Routes>
    </>
  )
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
      .catch(e => setConnected(e))
  }, []);

  if (connected) {
    localStorage.removeItem("wasGonnaStartGame");
    return <Navigate to={wasGonnaStartGame ? "/game?gameId=": "/"} replace={true} />
  }
  else if (connected === false) return <Loading />
  else return <main>{translation.error_connection}{connected}</main>
}

export default App;
