import { useEffect, useState } from "react";

let timeout: number;
export function AnimatedText({ text, offset }: { text: string, offset: number }) {
  const [adv, setAdv] = useState("");

  function helper(i:number) {
    const arr = text.split("");
    if (i == arr.length || adv.length >= arr.length) return;
    setAdv(adv => adv + arr[i]);
    timeout = setTimeout(() => helper(i + 1), 40);
  }
  useEffect(() => {
    timeout = setTimeout(() => helper(0), offset);
    return () => clearTimeout(timeout);
  }, []);

  return <p>{adv} /</p>;
}
