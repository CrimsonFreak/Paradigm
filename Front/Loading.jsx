import { useEffect } from "react";
import { useState } from "react"
import translation from "./src/translations";

function Loading() {
  const [dots, setDots] = useState("");

  function interval() {
    setDots(d => d.length >= 3 ? "" : d + ".")
  }

  useEffect(() => {
    setInterval(interval, 500);
  }, [])
  return <div>{translation.reg_loading}{dots}</div>
}

export default Loading