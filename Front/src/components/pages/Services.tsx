import { useEffect, useState } from "react";

import Exploration from "../../assets/EXPLORATION.png";
import Expedition from "../../assets/EXPEDITION.png";
import Developpment from "../../assets/DEVELOPPMENT.png";
import Attribution from "../../assets/ATTRIBUTION.png";
import Academy from "../../assets/SCIENCESACADEMIE 1.png";
import Noble from "../../assets/NBL-TEAM_RED 3.png";
import Echo from "../../assets/ECHO-TEAM_RED 3.png";
import Contact from "../../assets/BOUTON CONTACT.svg";
import Video from "../../assets/TRAILER PARADIGM.mp4";
import Logo from "../../assets/ParaLOGO_1 1.svg";
import { Link } from "react-router-dom";
import { AnimatedText } from "../tools/AnimatedText";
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
          <AnimatedText text = "SCIENCES" offset={0}/>
          <AnimatedText text = "DÉCOUVERTES" offset={500}/>
          <AnimatedText text = "TERRES INCONNUES" offset={1000}/>
          <AnimatedText text = "POINTS D'INTERÊT" offset={1500}/>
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
          <AnimatedText text = "RECHERCHE" offset={2000}/>
          <AnimatedText text = "RÉCUPÉRATION" offset={2500}/>
          <AnimatedText text = "RENSEIGNEMENT" offset={3000}/>
          <AnimatedText text = "TRANSPORT" offset={3500}/>
          <AnimatedText text = "ESCORTE" offset={4000}/>
          <AnimatedText text = "ASSISTANCE EN DANGER" offset={4500}/>
        </div>
      </div>
      <div className="attribution">
        <img src={Attribution} alt="" className="background" />
        <h2>
          DÉVELOPPEMENT
          <img src={Echo} />
        </h2>
        <img src={Developpment} alt="" className="icon" />
        <div className={`text ${isExpanded ? "expanded" : ""}`}>
          <AnimatedText text = "CRAFTING" offset={5000}/>
          <AnimatedText text = "BUILDING" offset={5500}/>
          <AnimatedText text = "RESSOURCES" offset={6000}/>
          <AnimatedText text = "ACCOMPAGNEMENT" offset={6500}/>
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
