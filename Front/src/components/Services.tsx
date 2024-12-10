import { useEffect, useState } from "react";

import Exploration from "../assets/EXPLORATION.png";
import Expedition from "../assets/EXPEDITION.png";
import Developpment from "../assets/DEVELOPPMENT.png";
import Attribution from "../assets/ATTRIBUTION.png";
import Academy from "../assets/SCIENCESACADEMIE 1.png";
import Noble from "../assets/NBL-TEAM_RED 3.png";
import Echo from "../assets/ECHO-TEAM_RED 3.png";
import Contact from "../assets/BOUTON CONTACT.svg";
import Video from "../assets/TRAILER PARADIGM.mp4";
import Logo from "../assets/ParaLOGO_1 1.svg";
import { Link } from "react-router-dom";
export function Services() {
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsExpanded(true);
    }, 50);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="presentation">
      <video controls poster={Logo}>
        <source src={Video} type="video/mp4" />
      </video>
      <div className="attribution">
        <img src={Attribution} alt="" className="background" />
        <h2>
          EXPLORATION
          <img src={Noble} />
          <img src={Academy} />
        </h2>
        <img src={Exploration} alt="" className="icon" />
        <div className={`text ${isExpanded ? "expanded" : ""}`}>
          <p>SCIENCES /</p>
          <p>DECOUVERTES /</p>
          <p>TERRES INCONNUES /</p>
          <p>POINTS D'INTERÊT /</p>
        </div>
      </div>
      <div className="attribution">
        <img src={Attribution} alt="" className="background" />
        <h2>
          EXPEDITION
          <img src={Noble} />
          <img src={Academy} />
        </h2>
        <img src={Expedition} alt="" className="icon" />
        <div className={`text ${isExpanded ? "expanded" : ""}`}>
          <p>RECHERCHE /</p>
          <p>RECUPERATION /</p>
          <p>RENSEIGNEMENT /</p>
          <p>TRANSPORT /</p>
          <p>ESCORTE /</p>
          <p>ASSISTANCE EN DANGER /</p>
        </div>
      </div>
      <div className="attribution">
        <img src={Attribution} alt="" className="background" />
        <h2>
          DEVELOPPEMENT
          <img src={Echo} />
        </h2>
        <img src={Developpment} alt="" className="icon" />
        <div className={`text ${isExpanded ? "expanded" : ""}`}>
          <p>CRAFTING /</p>
          <p>BUILDING /</p>
          <p>RESSOURCES /</p>
          <p>ACCOMPAGNEMENT /</p>
        </div>
      </div>
      <Link to="/contact">
        <button>
          <p>NOUS CONTACTER</p>
          <img className="clickable" src={Contact}></img>
        </button>
      </Link>
    </main>
  );
}
