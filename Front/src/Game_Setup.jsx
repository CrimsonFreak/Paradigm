
import ToricImg from "./assets/CharacterOne.png";
import SloanImg from "./assets/CharacterTwo.png";
import DamsonImg from "./assets/CharacterThree.png";
import ToricDesc from "./characters/descriptions/Toric";
import SloanDesc from "./characters/descriptions/Sloan";
import DamsonDesc from "./characters/descriptions/Damson";
import { useEffect, useState } from "react";
import Modal_Connection from "./Modal_Connection";
import { createGame, getGames, ping } from "./scripts/apiCalls";
import Game from "./Game";
import { useSearchParams } from "react-router-dom";

function Game_Setup() {
  const [searchParams] = useSearchParams();
  const [games, setGames] = useState([]);
  const [mode, setMode] = useState("");
  const [currentGame, setCurrentGame] = useState(searchParams.get("gameId"));
  const charState = useState(null);

  // val means "validate", idicates that the user needs authentification to proceed
  // s means "session" (probably), indicates that the user needs to select an auth method.
  // kinda messy, but it work. 
  // Basically : 
  // - Land on the page
  // - Click a button
  // - connected ? go where requested (new or load)
  // - : auth or play as guest
  useEffect(() => {
    if (mode.startsWith("val")) {
      ping()
        .then(c => setMode(m => c ? m.split("-")[1] : "s" + m))
        .catch(() => setMode(m => "s" + m));
    }
    else if (mode == "load") {
      getGames()
        .then(player => setGames(player?.Games))
        .catch(console.warn);
    }
  }, [mode])

  function Screen_LoadGame() {
    return <>
      <div className='bg' />
      <h1>Parties en cours</h1>
      <div className="games">
        {
          games.map(game => <div className="game" key={game.id}>
            <b>{game.character}</b>
            <span>Avancement: {game.path.length}</span>
            <button onClick={() => {
              setCurrentGame(game.id);
              setLoadingGame(false);
            }}>Charger</button>
          </div>)
        }
        <button onClick={() => setMode("")}>Retour</button>
      </div>
    </>
  }

  function Screen_NewGame() {
    return <main className="chars">
      <Character
        name={"Toric Mhiort"}
        pic={ToricImg}
        desc={<ToricDesc />}
        charState={charState}
        setGameId={setCurrentGame}
      />
      <Character
        name={"Sloan Albajini"}
        pic={SloanImg}
        desc={<SloanDesc />}
        charState={charState}
        setGameId={setCurrentGame}
      />
      <Character
        name={"Damson Parks"}
        pic={DamsonImg}
        desc={<DamsonDesc />}
        charState={charState}
        setGameId={setCurrentGame}
      />
    </main>
  }

  function Screen_LoadConnect() {
    return <div>
      Chargement...
      {
        mode.startsWith("s") &&
        <Modal_Connection callback={() => { setMode("new"); }} character={charState[0]} />
      }
    </div>
  }

  function Screen_Splash() {
    return <div className="splash">
      <h1>La traque de Holden Shift 2</h1>
      <button onClick={() => setMode("val-new")}>Nouvelle partie</button>
      <button onClick={() => setMode("val-load")}>Charger une partie</button>
    </div>
  }

  if (currentGame) return <Game gameId={currentGame} />
  else if (mode == "load" && games) return <Screen_LoadGame />
  else if (mode == "new") return <Screen_NewGame />
  else if (mode.includes("val")) return <Screen_LoadConnect />
  else return <Screen_Splash />
}

function Character({ name, pic, desc, charState, setGameId }) {
  const [selectedCharacter, setSelectedCharacter] = charState;
  const [loading, setLoading] = useState(false);

  function onSelect() {
    if (!selectedCharacter) setSelectedCharacter(name);
    else {
      setLoading(true);
      createGame(selectedCharacter)
        .then(id => {
          id ? setGameId(id) : setGameId(name);
          setLoading(false);
        })
        .catch(e => {
          console.warn(e);
          setLoading(false);
        });
    }
  }

  if (loading) return <div>Chargement...</div>
  if (!selectedCharacter || selectedCharacter == name) return (
    <div className="char-selector" >
      <h3>{name}</h3>
      <div className="img-w">
        <img src={pic} alt="" />
      </div>
      {desc}
      <div className="buttons">
        {
          selectedCharacter == name &&
          <button onClick={() => setSelectedCharacter(null)}>Retour</button>
        }
        <button onClick={onSelect}>Commencer une partie</button>
      </div>
    </div>
  )
}

export default Game_Setup;