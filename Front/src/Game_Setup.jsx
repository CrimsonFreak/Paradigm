
import ToricImg from "./assets/CharacterOne.png";
import SloanImg from "./assets/CharacterTwo.png";
import DamsonImg from "./assets/CharacterThree.png";
import ToricDesc from "./characters/descriptions/Toric";
import SloanDesc from "./characters/descriptions/Sloan";
import DamsonDesc from "./characters/descriptions/Damson";
import { useEffect, useState } from "react";
import Modal_Connection from "./Modal_Connection";
import { createGame, getGames, ping, deleteGame } from "./scripts/apiCalls";
import Game from "./Game";
import { useSearchParams } from "react-router-dom";
import Loading from "../Loading";
import Modal_YesNo from "./Modal_YesNo";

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
            <span>Avancement: {game.path.length}</span>
            <button onClick={() => {
              setCurrentGame(game.id);
              setLoadingGame(false);
            }}>Charger</button>
            <button className="del"
              onClick={() => setDel(game.id)}
            >Supprimer</button>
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
            yesText={"Supprimer"}
            noText={"Ne pas supprimer"}
          />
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
      <Loading />
      {
        mode.startsWith("s") &&
        <Modal_Connection callback={() => { setMode("new"); }} character={charState[0]} clear={() => setMode("")} />
      }
    </div>
  }

  function Screen_Splash() {
    return <div className="splash">
      <h1>La traque de Holden Shift 2</h1>
      <div className="disclaimer">
        <h3>Notre Jeu vous propose 3 aventures</h3>
        <p>
          Sélectionnez un personnage pour choisir son histoire
          Vous devrez remplir les objectifs selon la volonté de votre personnage
          Vos choix auront des impacts sur vos possibilités suivantes mais pas sur l'Histoire proposée.</p>
        <p>
          Nous vous demandons de bien lire chaque fiche de personnage avant de vous lancer
          Aussi, si vous souhaitez comprendre le jeu dans son intégralité, vous devrez terminer
          les histoires de chacun des personnages pour accéder à l'Histoire complète.</p>
        <p>
          Vous disposerez de points de compétences pour vous aiguiller dans vos choix majeurs.
          La réputation de votre personnage peut aussi avoir des conséquences
          Elle est affectée par vos choix majeurs et mineurs et peut avoir un impact
          à un moment donné dans l'histoire de votre personnage.</p>
        <p>
          Certains événements devront être réalisé dans Star Citizen pour débloquer la suite des aventures
          Nous vous conseillons malgré tout de progresser individuellement pour conserver les
          surprises dés événements rencontrés et vécus dans les 3 histoires.
        </p>
        <p>
          <strong>Vous devez donc disposer d'un accès à Star Citizen par Cloud Imperium. </strong>
          <strong>Si ce n'est pas le cas, remplissez ce code STAR-S4WD-72D3 en créant un compte RSI </strong>
          et commencer votre aventure ici: <a href="https://robertsspaceindustries.com">https://robertsspaceindustries.com</a>
        </p>

        <hr />
        <p>
          Cette aventure sera "Difficile", les choix sont importants
          Plusieurs "Fins" sont à prévoir.
        </p>

        <p>
          Nous vous souhaitons une agréable expérience.
        </p>

        <h4>Calek et Crimson</h4>
      </div>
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
          <button onClick={() => setSelectedCharacter(null)}>Retour</button>
        }
        <button onClick={onSelect}>Commencer une partie</button>
      </div>
    </div>
  )
}

export default Game_Setup;