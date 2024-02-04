import { useEffect } from "react";
import { useState } from "react"

function Loading() {
  const [dots, setDots] = useState("");

  function interval() {
    setDots(d => d.length >= 3 ? "" : d + ".")
  }

  useEffect(() => {
    setInterval(interval, 500);
  }, [])
  return <div>Chargement{dots}</div>
}

export default Loading