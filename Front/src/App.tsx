import {
  Navigate,
  Route,
  Routes,
  useSearchParams
} from "react-router-dom";
import { useEffect, useState } from "react";
import translation from "./translations";
import FooterImage from "./assets/PIED PAGE.svg"
import { Navbar, Home, Services, Journal} from "./components";
import Game_Tactics from "./components/tactics/Game_Tactics";
import { getUserData } from "./scripts";
import Loading from "./components/tools/Loading";
import { Workshop } from "./components/pages/Workshop";
import { Contact } from "./components/pages/Contact";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" Component={Home} />
        <Route path="/auth" Component={Auth} />
        <Route path="/services" Component={Services} />
        <Route path="/journal" Component={Journal} />
        <Route path="/tactics" Component={Game_Tactics} />
        <Route path="/workshop" Component={Workshop} />
        <Route path="/contact" Component={Contact} />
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
