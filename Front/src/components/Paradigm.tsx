import Captain from "../assets/HOLDEN SHIFT.png"
import Organization from "../assets/ORGANISATION.png"
import Roles from "../assets/RÔLES.png"
import Missions from "../assets/MISSIONS.png"
import Contact from "../assets/BOUTON CONTACT.png"
export function Paradigm({}) {
  return (
    <main className="para-border presentation">
      <img src={Captain}></img>
      <img src={Organization}></img>
      <img src={Roles}></img>
      <img src={Missions}></img>
      <img className="clickable" src={Contact}></img>
    </main>
  );
}
