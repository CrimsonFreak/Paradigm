import { useEffect, useState } from "react";
import axios from "axios";

function Shell({ text, callback }) {
  const [displayCaret, setDisplayCaret] = useState(true);
  const [displayText, setDisplayText] = useState([]);
  const [writingText, setWritingText] = useState("");
  const [inputText, setInputText] = useState("");
  const caret = "█"

  useEffect(() => {
    const intCaret = setInterval(() => setDisplayCaret(v => !v), 500);

    return () => {
      clearInterval(intCaret);
    }
  }, []);

  useEffect(() => {
    async function helper(e) {
      if (e.key.length == 1) setInputText(t => t + e.key);
      else if (e.key == "Backspace") setInputText(t => t.slice(0, t.length - 1));
      else if (e.key == "Enter") {
        if (!callback) {
          setDisplayText(d => [...d, inputText]);
          setInputText("");
          const res = await axios.post("http://localhost:5147/ShellCommand", { command: inputText });
        }
        else callback(inputText);
      }
    }
    window.addEventListener("keydown", helper);
    const shell = document.getElementById("shell");
    shell.scrollTo(0, shell.scrollHeight);

    return () => {
      window.removeEventListener("keydown", helper);
    }
  }, [inputText])

  useEffect(() => {
    if (displayText.length >= text.length) return;
    autoWriteInShell(text[displayText.length]);
  }, [displayText]);

  useEffect(() => {
    if (displayText.some((t, i) => t != text[i])) {
      setDisplayText([]);
      setInputText([]);
    }
  }, [text])

  function autoWriteInShell(inputText) {
    const intText = setInterval(() => {
      setWritingText((alreadyDisplayed) => {
        const retVal = alreadyDisplayed + inputText.charAt(alreadyDisplayed.length);
        if (retVal == inputText) {
          clearInterval(intText);
          setDisplayText(d => [...d, inputText]);
          return "";
        }
        return retVal;
      });
    }, 10);
  }

  return (

    <div className="shell" id="shell">
      {
        displayText.map((t, i) => <span key={i}>/// {t}</span>)
      }
      <span>/// {inputText}{writingText}{displayCaret ? caret : ""}</span>
    </div>
  )
}

export default Shell