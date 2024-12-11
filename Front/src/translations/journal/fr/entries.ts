export type JournalEntry = {
  title: string;
  texts: string[];
  image: string
};
import Colibri from "../../../assets/COLIBRI.png";
import Tension from "../../../assets/TENSION.png";
import Erosion from "../../../assets/EROSION.png";

export const JournalEntries: JournalEntry[] = [
  {
    title: "LE FLÉAU DU COLIBRI",
    image: Colibri,
    texts: [
      `Le pilote du F7C-R, XXXXXXXXXXXXX, informe NOBLE 3 de l'accès
        sécurisé à PYRO IV. Le "SOLOMON", dirigé par le Capitaine SHIFT, fait
        route vers la planète afin d'y recueillir un maximum de données et
        remplir la mission alors confiée par XXXXXXXXXXXXX quatre jours plus
        tôt.`,
      `Pourtant, rien ne va se passer comme prévu, le radar du
          "SOLOMON" détecte d'étranges anomalies cartographiques juste avant
          d'arriver sur PYRO IV, à quelques millions de kilomètres seulement de
          son objectif. En effet, les instruments de bord ont enregistré une
          activité inhabituelle dans le calcul de distance des astres du
          système. Après de nombreux tests et calculs, il s'est avéré que
          lorsque PYRO II se trouvait entre PYRO IV et son étoile, le plus
          parfaitement aligné possible, un étrange phénomène se produisait dans
          le coeur de certains astéorides environnants.`,
      `
        Une étude plus poussée fût réalisée sur les astéroides en
          question lors d'un second voyage, un mois plus tard, pour détailler le
          phénomène. Mais le plus important allait être révélé dans les
          laboratoires de PARADIGM. Un échantillon d'astéroide avait été
          récupéré pour déterminer l'affecte du phénomène sur la matière qui le
          composait, soit du XXXXXX, ainsi que des molécules de XXXXXXXXXXXXX,
          qui ne pouvaient pas exister auparavant sur ce type d'astéroide étudié
          dans la région de PYRO IV. Cette découverte allait pousser les équipes
          de PARADIGM à en apprendre plus sur le comportement de ce qu'ils
          appelleraient désormais le "Colibri".
        `,
      `
        Lors d'un test annexe sur les matières récupérables dans le
          secteur, le Colibri fût placé au coeur d'un nouvel astéroide composé
          de Quantanium, et l'effet ne se fit pas attendre. l'équipe PARADIGM
          n'eut d'autre choix que d'isoler le composant qu'il venait de
          produire, qui s'attaquait au Quantanium pour le réduire en cendres,
          "comme déchargé de toute énergie, vidé de son âme", dirait plus tard
          le Capitaine SHIFT à des journalistes de XXXXXXXXX.
        `,
      `
        Ainsi est né, le "Fléau du Colibri", encore très secret
          aujourd'hui, mais très difficile à étudier vu les circonstances
          requises pour le développer et le rendre accessible.
        `,
    ],
  },
  {
    title: "TRANSFERT SOUS TENSION",
    image: Tension,
    texts: ["À VENIR"]
  },
  {
    title: "L'ÉROSION CUMULABLE",
    image: Erosion,
    texts: ["À VENIR"]
  }
];
