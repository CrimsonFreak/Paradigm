import { useEffect, useState } from "react";

export function Modal_Help({ clean }: { clean: Function }) {
  const [step, setStep] = useState(0);
  const infos = Array.from(
    document.getElementsByClassName("info")
  ) as HTMLDivElement[];

  useEffect(() => {
    for (const info of infos) {
      info.style.zIndex = "1";
    }

    if (step == 1) {
      infos[1].style.zIndex = "1000";
    }
    if (step == 2) {
      infos[0].style.zIndex = "1000";
    }
  }, [step]);

  function onclean() {
    for (const info of infos) {
      info.style.zIndex = "1";
    }
    clean();
  }

  const disp = tutoSteps[step];

  return (
    <div className="modal-wrapper" onClick={() => onclean()}>
      <div className="modal-content large" onClick={(e) => e.stopPropagation()}>
        <h2>{disp.title}</h2>
        {disp.texts.map((t, i) => (
          <p key={i}>{t}</p>
        ))}
        <div className="buttons">
          {step > 0 && (
            <button onClick={() => setStep((s) => s - 1)}>PRÉCÉDENT</button>
          )}
          {step < tutoSteps.length - 1 && (
            <button onClick={() => setStep((s) => s + 1)}>SUIVANT</button>
          )}
        </div>
      </div>
    </div>
  );
}

const tutoSteps = [
  {
    title: "Bienvenue dans SC tactics",
    texts: [
      `Cette fenêtre va vous présenter les bases du jeu. Par souci d'indépendance et de giga-flemme, 
      ce tutoriel se contentera d'explications, et il vous appartiendra de les expérimenter par vous-même.`,
      `Cliquez sur suivant pour commencer. Vous pouvez quitter la fenêtre à tout moment en cliquant hors de ce cadre.`,
    ],
  },
  {
    title: "Les bases",
    texts: [
      `Vous commandez un escadron de vaisseaux pris dans une escarmouche. Venez à bout des vaisseaux adverses en en perdant un minimum vous-même.`,
      `L'écran central représente le "terrain" (la zone de combats). Vous y trouverez toutes sortes d'astéroïdes
      débris et autres épaves dont vous pourrez tirer parti. 
      Attention en revanche. Vos pilotes devront faire preuve d'adresse pour ne pas endommager leurs chasseurs !`,
      `Les informations sur l'initiative et l'état de combat des vaisseaux engagés est visible dans la colonne de droite.`,
    ],
  },
  {
    title: "Le tour",
    texts: [
      `Chaque vaisseau démarre avec une initiative correspondant à sa lecture de la situation lors du début de la bataille.
      Les pilotes les plus avertis pourront donc réaliser leurs action avant les autres, qui seront dans la réaction.
      Certains évènements peuvent permettre de reprendre l'initiative, restez donc vigilants !`,
      `Quand vient le tour d'un de vos pilotes, celui-ci peut réaliser une action permise par son vaisseau (différents vaisseaux, différents actions).
      Chaque action prend en compte les capacités du pilote et du vaisseau, ainsi que les évènements imprévus qui sont
      nombreux lors d'une bataille !`,
      `Le vaisseau dont c'est le tour est surligné en bleu. Cependant vous pouvez toujour sélectionner d'autre vaisseaux pour étude avant de jouer.`,
      `Les cases surlignées en jaune indiquent les zones dans lesquelles une action peut être réalisée.`,
      `Les informations sur vos pilotes et le terrain sont visibles dans la colonne de gauche. 
      Vous y trouverez également le récapitulatif des actions menées.`,
    ],
  },
  {
    title: "Fin de la partie",
    texts: [
      `La partie se termine quand tous les vaisseaux d'un camp ont été détruits. Vous vous verrez attribuer un score en fonction
      de votre maîtrise de la situation. Bonne chance commandant !`,
    ],
  },
];
