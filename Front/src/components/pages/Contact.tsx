import Discord from "../../assets/DISCORD.png";
import Spectrum from "../../assets/SPECTRUM.png";
import Youtube from "../../assets/YOUTUBE.png";
import YoutubeBg from "../../assets/YOUTUBE BG.png";
import SpectrumBg from "../../assets/SPECTRUM BG.png";
import DiscordBg from "../../assets/DISCORD BG.png";
import Attribution from "../../assets/ATTRIBUTION.png";

export function Contact() {
  return (
    <div className="presentation">
      <div
        className="attribution link big"
        onClick={() => window.open("https://discord.gg/HAsWD5ayYg", "_blank")}
      >
        <img src={DiscordBg} alt="" className="background" />
        <h2>DISCORD</h2>
        <img src={Discord} alt="" className="icon" />
        <div className="text-small">
          <p>
            Notre réseau externe sécurisé vous garanti l'anonymat et
            l'interaction avec notre groupe dans un espace privilégié.
          </p>

          <p>
            Vous pouvez aussi décider de suivre nos actualités et missions
            déployées en format public.
          </p>

          <p>
            Les responsables de Corporations, Organisations ou toute entité
            souhaitant collaborer occasionnellement ou durablement est priée
            d'accéder à cet espace le temps que nos communications Spectrum-UEE
            soient pleinement opérationnelles et sécurisées.
          </p>
        </div>
      </div>
      <div
        className="attribution link big"
        onClick={() =>
          window.open("https://robertsspaceindustries.com/orgs/PRDGM", "_blank")
        }
      >
        <img src={SpectrumBg} alt="" className="background" />
        <h2>SPECTRUM </h2>
        <img src={Spectrum} alt="" className="icon" />
        <div className="text-small">
          <p>
            Le réseau interne UEE et son déploiement interstellaire permet
            efficacement de nous connecter entre groupes.
          </p>
          <p>
            Cependant, sa dernière maintenance eu été défaillante, les
            communications en prenant un certain coup, nous vous conseillons de
            passer via notre réseau externe ci-dessus, mais vous pouvez
            constater notre accès public sur le réseau officiel.
          </p>
        </div>
      </div>
      <div className="attribution link big">
        <img
          src={YoutubeBg}
          alt=""
          className="background"
          onClick={() =>
            window.open("https://www.youtube.com/@PARADIGM_SC", "_blank")
          }
        />
        <h2>YOUTUBE</h2>
        <img src={Youtube} alt="" className="icon" />
        <div className="text-small">
          <p>
            Devenant la principale plateforme de données visuelles, Youtube sera
            votre support d'archives vidéo comprenant nos représentations les
            plus concrètes.
          </p>
          <p>
            Tout est disponible en continu, temps que le réseau principal
            Spectrum ne saura pas convenir à ce genre de diffusion.
          </p>
          <p>
            Vos retours sur nos contenus permettront l'évolution de ceux-ci,
            sans porter atteinte à nos activités qui doivent rester
            confidentielles.
          </p>
        </div>
      </div>
    </div>
  );
}
