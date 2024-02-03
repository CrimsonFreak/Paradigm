const str = import.meta.env.VITE_DISCORD_REDIRECT;
function Modal_Connection({ character, callback }) {

  function discordConnect() {
    localStorage.setItem("wasGonnaStartGame", "/game/" + character);
    window.location.href = str
  }

  return <div className="modal-wrapper">
    <div className="modal-content" >
      <button onClick={() => callback(null)}>
        <img src="/anon.svg" style={{ height: "50px" }} />
        Jouer en tant qu'invité
        <br />
        ( Pas d'enregistrement possible )
      </button>
      <button onClick={discordConnect}>
        <img src="/discord.svg" style={{ height: "50px" }} />
        Se connecter avec discord
      </button>
    </div>
  </div>
}

export default Modal_Connection;