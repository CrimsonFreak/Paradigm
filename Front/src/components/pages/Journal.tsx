import Border from "../../assets/JOURNAL BORDER.png";
import { useEffect, useRef, useState } from "react";
import {
  JournalEntry,
  JournalEntries,
} from "../../translations/journal/fr/entries";

export function Journal() {
  return (
    <main className="presentation">
      {JournalEntries.map((entry) => (
        <Entry {...entry} key={entry.title} />
      ))}
    </main>
  );
}

function Entry({ title, texts, image }: JournalEntry) {
  const [expanded, setExpanded] = useState(false);
  const [parentHeight, setParentHeight] = useState("auto");
  const childRef = useRef<HTMLDivElement>(null as any);

  useEffect(() => {
    if (childRef.current) {
      const height = (expanded ? childRef.current.scrollHeight : 0) + 136;
      setParentHeight(`${height}px`);
    }
  }, [expanded]);

  return (
    <div
      className={"entry " + (expanded ? "expanded" : "")}
      style={{
        height: parentHeight,
      }}
    >
      <button
        className={"title " + (expanded ? "expanded" : "")}
        onClick={() => setExpanded((e) => !e)}
      >
        <h2>{title}</h2>
        <div className="title-image">
          <img src={image} alt="" className="thumbnail" />
          <img src={Border} alt="" className="border" />
        </div>
      </button>
      <div className={"text " + (expanded ? "expanded" : "")} ref={childRef}>
        {texts.map((text, i) => (
          <p key={i}>&emsp; {text}</p>
        ))}
      </div>
    </div>
  );
}
