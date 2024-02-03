import Carrack from "./assets/Carrack.png";
import Corsair from "./assets/Corsair.png";
import Logo from "./assets/Paradigm_logo.png"
import Shell from './Shell';
import fr from "./translations/fr";
import en from "./translations/en";
function Paradigm() {

  return (
    <>
      <div className='bg'></div>
      <div className="head">
        <a className="logo" href="/">
          <img src={Logo} alt="" />
        </a>
        <Shell text={fr.shell} />
      </div>

      <div className="panels">
        <div className="panel">
          <h2>L'intrépide</h2>
          <img src={Carrack} />
          <div className="info">
            <p># CAPITAINE : Holden Shift</p>
            <p># PILOTE : Jean-Michel Pilote</p>
          </div>
        </div>
        <div className="panel">
          <h2>Le Black Pearl</h2>
          <img src={Corsair} />
          <div className="info">
            <p># CAPITAINE : Holden Shift</p>
            <p># PILOTE : Jean-Michel Pilote</p>
          </div>
        </div>
        <div className="panel">
          <h2>Le Black Pearl</h2>
          <img src={Corsair} />
          <div className="info">
            <p># CAPITAINE : Holden Shift</p>
            <p># PILOTE : Jean-Michel Pilote</p>
          </div>
        </div>
      </div>
    </>
  )
}


export default Paradigm