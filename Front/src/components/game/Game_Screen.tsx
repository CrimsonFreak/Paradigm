import { useCallback, useEffect, useState } from "react";
import { getProgress, getStepForChar, setProgress } from "../../scripts/api_calls";

import Shell from "../tools/Shell";
import Markdown from "react-markdown";
import Loading from "../Loading";
import translation from "../../translations";
import axios from "axios";

function Game_Screen({ gameId }) {
  const [bg, setBg] = useState("");
  const [path, setPath] = useState([]);
  const [game, setGame] = useState(null);
  const [avatar, setAvatar] = useState("");
  const [loading, setLoading] = useState(true);
  const [animDone, setAnimDone] = useState(false);
  const [stepCounter, setStepCounter] = useState(0);
  const [substepCounter, setSubstepCounter] = useState(0);
  const [currentStepData, setCurrentStepData] = useState(null);
  const [shellText, setShellText] = useState([translation.shell_prompt]);

  const { choices: currentChoices, text: currentTextList, stepIndex: currentStep } = currentStepData ?? {};;
  const needChoice = substepCounter == currentTextList?.length - 1;

  useEffect(() => {
    loadGameProgress();
    async function loadGameProgress() {
      if (isNaN(gameId)) {
        setGame({ character: gameId });
        return;
      }
      const progress = await getProgress(gameId);
      setGame(progress);
      setPath(progress.path);
      setStepCounter(progress.path.length);
      setLoading(false);
    }
  }, []);

  useEffect(() => {

    if (game) loadNextStep(game.character);

  }, [stepCounter, game]);

  async function loadNextStep(character) {
    if (currentStep == stepCounter) return;
    setLoading(true);
    const newStep = await getStepForChar(character, stepCounter, path.at(-1)?.yields || 0);
    setShellText([translation.shell_prompt]);
    setSubstepCounter(0);
    setCurrentStepData(newStep);
    setLoading(false);
  }

  function onRightAnswer(answerIndex) {
    const selectedAns = currentChoices[answerIndex];
    selectedAns.index = answerIndex;
    setProgress(game.id, selectedAns);
    setPath(p => [...p, selectedAns]);
    setStepCounter(s => s + 1);
  }

  function onWrongAnswer(answerText) {
    setShellText([answerText, translation.shell_answer_wrong]);
  }

  function onAnswer(answerText) {
    // What happens here ?
    // basically the user can input the answer index (1 based for readability, reason why we decrement it)
    // OR they can input the actual text of the answer, in which case we have to run a find query.
    let answerIndex = parseInt(answerText);

    if (isNaN(answerIndex)) answerIndex = currentChoices.findIndex(({ accepts }) => accepts.includes(answerText.toLowerCase()));
    else answerIndex--;

    const numIsInRange = answerIndex > -1 && !isNaN(answerIndex) && answerIndex - 1 < currentChoices.length;

    if (numIsInRange) onRightAnswer(answerIndex);
    else onWrongAnswer(answerText);
  }


  function UserInput() {

    if (loading) return <Loading />;
    else if (needChoice) return <Shell text={shellText} callback={onAnswer} />
    else return <button
      className="next"
      onClick={() => setSubstepCounter(c => c + 1)}
      tabIndex={0}
      autoFocus={true}
    >{translation.game_next}</button>

  }

  function Decor({ children }) {
    return <div className="decor">
      <img className="player" src="/Sloan.png" />
      <img className="background" src={bg} />
      <img className="avatar" src={avatar} />
      {children}

    </div>
  }

  function CurrentStep() {
    if (!currentStepData || Object.values(currentStepData).some(v => isNaN(v) && !v) || !game) return <Loading />;
    const text = currentTextList[substepCounter]
    const textIsPlayer = game.character.split(" ")[0] == text.split("#### ")[1].split(" :")[0];
    const className = textIsPlayer ? " left" : " right";
    const [writeIn, setWriteIn] = useState(text + ".");
    const [winInterval, setWinInterval] = useState(null);

    useEffect(() => {
      autoWrite();
    }, [])

    function h4({ children }) {
      const [display, setDisplay] = useState(true);
      const [toTime, setToTime] = useState(180);

      useEffect(() => { setTimeout(() => blink(toTime), toTime) }, []);

      function blink(t) {
        if (t >= 0) {
          setDisplay(d => !d);
          setToTime(t2 => {
            const nt = t2 - 30;
            setTimeout(() => blink(nt), nt);
            return nt;
          });
        }
        else setDisplay(true);

      }
      return <h4 style={{ visibility: display ? "visible" : "hidden" }}>{children}</h4>
    }

    function code() {
      if (false) return <span className="choice"><u>{translation.game_choice}</u> : {selected.text[axios.defaults.headers.common["X-Locale"]]}</span>
      else return currentChoices?.map(({ text }, i) => <span key={i} className="choice"><u>{translation.game_choice} {i + 1}</u> : {text[axios.defaults.headers.common["X-Locale"]]}</span>)
    }

    function img({ alt, src }) {
      if (["bg", "background"].includes(alt.toLowerCase())) setBg(src);
      else if (alt.toLowerCase() == "avatar") setAvatar(src);
    }

    function p({ children }) {
      const checnotSpecial = (children, add = "") => (typeof children == "string" && (children.startsWith(add + "!") || children.startsWith(add + "#")));
      if (
        checnotSpecial(children) ||
        Array.isArray(children) && children.some(c => checnotSpecial(c, "\n"))
      ) return <p>...</p>;
      else return <p>{children || "..."}</p>
    }

    console.log(winInterval);

    function autoWrite() {
      const intText = setInterval(() => {
        setWriteIn((alreadyDisplayed) => {
          if (alreadyDisplayed.length > text.length) return "";
          const retVal = alreadyDisplayed + text.substring(alreadyDisplayed.length, alreadyDisplayed.length + 2);
          if (retVal == text) {
            clearInterval(intText);
            setWinInterval(null);
            return text;
          }
          return retVal;
        });
      }, 20);

      setWinInterval(intText);
    }

    const onclick = () => {
      setWriteIn(text);
      clearInterval(winInterval);
      setWinInterval(null);
      if (!winInterval && !needChoice) {
        setSubstepCounter(c => c + 1);
      }
    }

    return <div
      className={"substep " + className}
      onClick={onclick}
    >
      <Markdown components={{ code, img, h4, p }}>
        {writeIn}
      </Markdown>
    </div>
  }

  return <>
    <main className="game-screen">
      <Decor />
      {/* display is column reverse*/}
      <CurrentStep />
    </main>
    <UserInput />
  </>

}




export default Game_Screen;