function Modal_Connection({ character, callback }) {

  function discordConnect() {
    localStorage.setItem("wasGonnaStartGame", "/game/" + character);
    window.location = "https://discord.com/api/oauth2/authorize?client_id=1016363984489820160&response_type=code&redirect_uri=https%3A%2F%2Fparadigm.crimsonfreak.com%2Fauth&scope=identify"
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