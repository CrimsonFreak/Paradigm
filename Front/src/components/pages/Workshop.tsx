import translation from "../../translations";
import Shell from "../tools/Shell";

export function Workshop() {
  return <div className="presentation">
    <Shell text={translation.shell}></Shell>
  </div>
}