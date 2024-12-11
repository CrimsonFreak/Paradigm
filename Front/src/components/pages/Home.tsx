import Organization from "../../assets/ORGANISATION.png";
import Roles from "../../assets/RÔLES.png";
import Missions from "../../assets/MISSIONS.png";
import Attribution from "../../assets/ATTRIBUTION.png";
import Shift from "../../assets/SHIFT.png";
import Contact from "../../assets/BOUTON CONTACT.svg";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export function Home({}) {
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsExpanded(true);
    }, 50);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="para-border presentation">
      <div
        className="attribution link"
        onClick={() => window.open("https://discord.gg/HAsWD5ayYg", "_blank")}
      >
        <img src={Attribution} alt="" className="background" />
        <h2>Cpt. SHIFT</h2>
        <img src={Shift} alt="" className="icon" />
        <div className="text-small">
          <p>
            PARADIGM est une Organisation fondée en 2954 par Holden Shift Elle
            se compose de plusieurs membres indépendants recrutés dans un même
            objectif: ► Découvrir les Paradigmes de l'Univers.
          </p>
          <p>
            PARADIGM donne à la flotte d'importants moyens d'indépendance et de
            liberté d'action tout en respectant les lois et réglementations de
            l'UEE.
          </p>
          <p>
            Le groupe insiste sur son retrait de toute politique extérieure,
            PARADIGM n'entretient que des liens commerciaux et amicaux avec un
            point important sur la confidentialité de ses engagements.
          </p>
        </div>
      </div>
      <br />
      <div className="topic">
        <h2>ORGANISATION</h2>
        <div className={`content ${isExpanded ? "expanded" : ""}`}>
          <div className="text">
            <p>Nous répartissons nos tâches entre deux corps d'action:</p>
            <ul>
              <li>
                L'équipe NOBLE assure des missions et des contrats d'un niveau
                de Dangers important.
              </li>
              <li>
                L'équipe ECHO assure des missions et des contrats d'un niveau de
                Dangers faible.
              </li>
            </ul>
            <p>
              Il est important de toujours considérer nos actions comme
              indépendantes et mesurées par rapport au degré de dangerosité
              évalué Aucun de nos engagements ne doit porter atteinte à autrui
              mais nous répondrons à toute action hostile pour notre survie.
            </p>
          </div>
          <img src={Organization} />
        </div>
      </div>
      <div className="topic">
        <h2>RÔLES</h2>
        <div
          className={`content ${isExpanded ? "expanded" : ""}`}
          style={{ top: "-8px" }}
        >
          <div className="text">
            <p>Nous avons défini notre Flotte au travers de 5 rôles :</p>
            <ul>
              <li>Un CAPITAINE organise et guide son équipage.</li>
              <li>
                Il peut déléguer des missions à son SECOND pour répartir les
                tâches.
              </li>
              <li>Le PILOTE connait son appareil comme personne.</li>
              <li>Un INGÉNIEUR de qualité permet une efficacité imparable.</li>
              <li>Notre rôle le plus important: le POLYVALENT.</li>
            </ul>
            <p>
              Connaître les bases dans divers domaines et être capable de
              s'expertiser dans ce qui vous anime est essentiel pour nous, très
              utile pour s'adapter à chaque situation qui nous confronte.
            </p>
          </div>
          <img src={Roles}></img>
        </div>
      </div>
      <div className="topic">
        <h2>MISSIONS</h2>
        <div className={`content ${isExpanded ? "expanded" : ""}`}>
          <div className="text">
            <p>
              Notre groupe s'est construit sur un socle unique: Découvrir les
              Paradigmes de l'Univers.
            </p>
            <p>
              Chaque exploration nous révèle à quel point notre monde est
              précieux et que toute information est nécessaire à sa
              compréhension. Que ce soit du plus simple bourgeon aux savoir
              universel, nous avons pour mission de découvrir et de transmettre
              nos connaissances à autrui.
            </p>
            <p>
              Tout ce que nous entreprenons démarre par un cycle de
              confidentialité extrême et résulte par le partage aux plus
              nécessiteux.
            </p>
          </div>
          <img src={Missions}></img>
        </div>
      </div>
      <Link to="/services">
        <button>
          <p>NOS SERVICES</p>
          <img className="clickable" src={Contact}></img>
        </button>
      </Link>
    </main>
  );
}
