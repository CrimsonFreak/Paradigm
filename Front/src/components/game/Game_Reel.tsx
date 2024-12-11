import { useEffect, useState } from "react";
import { getProgress, getStepForChar, setProgress } from "../../scripts/api_calls";

import Shell from "../tools/Shell";
import Markdown from "react-markdown";
import Loading from "../Loading";
import translation from "../../translations";
import axios from "axios";

function Game_Reel({ gameId }) {
  const [reel, setReel] = useState([]);
  const [path, setPath] = useState([]);
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [stepCounter, setStepCounter] = useState(0);
  const [substepCounter, setSubstepCounter] = useState(0);
  const [currentStepData, setCurrentStepData] = useState({});
  const [shellText, setShellText] = useState([translation.shell_prompt]);

  const { choices: currentChoices, text: currentTextList, stepIndex: currentStep } = currentStepData;

  useEffect(() => {
    loadGameProgress();
    async function loadGameProgress() {
      if (isNaN(gameId)) {
        setGame({ character: gameId });
        return;
      }
      const progress = await getProgress(gameId);
      const promises = progress.path.map((choice, i) => getStepForChar(progress.character, i, choice.yields));
      const resolved = await Promise.all(promises);
      setReel(resolved.map(({ text, stepIndex }) => ({ text, stepIndex })));
      setGame(progress);
      setPath(progress.path);
      setStepCounter(progress.path.length);
      setLoading(false);
    }
  }, []);

  useEffect(() => {

    if (game) loadNextStep(game.character);

  }, [stepCounter, game]);

  // Scroll to bottom on any change
  useEffect(() => Array.from(document.getElementsByClassName("substep")).at(-1)?.scrollIntoView());

  async function loadNextStep(character) {
    setLoading(true);
    const newStep = await getStepForChar(character, stepCounter, path.at(-1)?.yields || 0);
    setShellText([translation.shell_prompt]);
    setSubstepCounter(0);
    setCurrentStepData(newStep);
    if (currentTextList)
      setReel(r => [...r, { text: currentTextList, stepIndex: currentStep }]);
    setLoading(false);
  }

  function onRightAnswer(answerIndex) {
    const selectedAns = currentChoices[answerIndex]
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

    console.log(answerIndex, answerText)
    if (isNaN(answerIndex)) answerIndex = currentChoices.findIndex(({ accepts }) => accepts.includes(answerText.toLowerCase()));
    else answerIndex--;

    console.log(answerIndex, answerText)
    const numIsInRange = !isNaN(answerIndex) && answerIndex - 1 < currentChoices.length;

    if (numIsInRange) onRightAnswer(answerIndex);
    else onWrongAnswer(answerText);
  }

  // I thought it'd be more legible with conditions presented like that
  // But it seems react is kinda bloated whatever you do :surprised_pikachu:
  // Iterate through reels entrie, then trough every subtext of that reel entry, then trun it to a Substep
  function Reel() {
    if (reel.length)
      return reel.map(({ text: textList }, step) =>
        textList?.map((t, i) =>
          <Substep selected={path[step]} text={t} key={step + i} />
        ));
  }

  function CurrentStep() {
    if (!currentTextList) return <Loading />;
    else return currentTextList.map((text, i) => {
      if (i <= substepCounter) return <Substep text={text} choices={currentChoices} key={stepCounter + substepCounter + i} />
    })
  }

  function UserInput() {
    const needChoice = substepCounter == currentTextList?.length - 1;

    if (loading) return <Loading />;
    else if (needChoice) return <Shell text={shellText} callback={onAnswer} />
    else return <div className="buttons">
      <button className="next" onClick={() => setSubstepCounter(c => c + 1)} tabIndex={0} autoFocus={true}>{translation.game_next}</button>
    </div>
  }

  return <main className="reel">
    <Reel />
    <CurrentStep />
    <UserInput />
  </main>

}

function Substep({ choices, selected, text }) {
  return <Markdown
    className="substep"
    components={{
      code() {
        if (selected) return <span className="choice"><u>{translation.game_choice}</u> : {selected.text[axios.defaults.headers.common["X-Locale"]]}</span>
        else return choices?.map(({ text }, i) => <span key={i} className="choice"><u>{translation.game_choice} {i + 1}</u> : {text[axios.defaults.headers.common["X-Locale"]]}</span>)
      }
    }}
  >
    {text}
  </Markdown>
}

export default Game_Reel;