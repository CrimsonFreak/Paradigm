import ToricImg from "./assets/CharacterOne.png";
import SloanImg from "./assets/CharacterTwo.png";
import DamsonImg from "./assets/CharacterThree.png";
import ToricDesc from "./translations/descpriptions/fr/Toric";
import SloanDesc from "./translations/descpriptions/fr/Sloan";
import DamsonDesc from "./translations/descpriptions/fr/Damson";
import { useEffect, useState } from "react";
import Modal_Connection from "./Modal_Connection";
import { createGame, getGames, ping, deleteGame } from "./scripts/apiCalls";
import Game from "./Game";
import { useSearchParams } from "react-router-dom";
import Loading from "../Loading";
import Modal_YesNo from "./Modal_YesNo";
import translation from "./translations";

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
    const [del, setDel] = useState(false);
    return <>
      <div className='bg' />
      <h1>Parties en cours</h1>
      <div className="games">
        {
          games.map(game => <div className="game" key={game.id}>
            <b>{game.character}</b>
            <span>{translation.game_progress}{game.path.length}</span>
            <button onClick={() => {
              setCurrentGame(game.id);
              setLoadingGame(false);
            }}>Charger</button>
            <button className="del"
              onClick={() => setDel(game.id)}
            >{translation.game_delete}</button>
          </div>)
        }
        {
          del &&
          <Modal_YesNo
            callback={
              async () => {
                await deleteGame(del);
                setGames(gs => gs.filter(g => g.id != del));
              }}
            clear={() => setDel(false)}
            yesText={translation.game_delete}
            noText={translation.game_dont_delete}
          />
        }
        <button onClick={() => setMode("")}>{translation.menu_back}</button>
      </div>
    </>
  }

  function Screen_NewGame() {
    return <main className="chars">
      <Character
        name={"Toric Mhiort"}
        pic={ToricImg}
        desc={<translation.react_description_toric />}
        charState={charState}
        setGameId={setCurrentGame}
      />
      <Character
        name={"Sloan Albajini"}
        pic={SloanImg}
        desc={<translation.react_description_sloan />}
        charState={charState}
        setGameId={setCurrentGame}
      />
      <Character
        name={"Damson Parks"}
        pic={DamsonImg}
        desc={<translation.react_description_damson />}
        charState={charState}
        setGameId={setCurrentGame}
      />
    </main>
  }

  function Screen_LoadConnect() {
    return <div>
      <Loading />
      {
        mode.startsWith("s") &&
        <Modal_Connection callback={() => { setMode("new"); }} character={charState[0]} clear={() => setMode("")} />
      }
    </div>
  }

  function Screen_Splash() {
    return <div className="splash">
      <h1>{translation.game_title}</h1>
      <translation.react_disclaimer />
      <button onClick={() => setMode("val-new")}>{translation.menu_new_game}</button>
      <button onClick={() => setMode("val-load")}>{translation.menu_load_game}</button>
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

  if (loading) return <Loading />;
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
          <button onClick={() => setSelectedCharacter(null)}>{translation.menu_back}</button>
        }
        <button onClick={onSelect}>{translation.menu_start_game}</button>
      </div>
    </div>
  )
}

export default Game_Setup;