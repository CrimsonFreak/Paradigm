import Logo from "../../assets/logo_main.svg";
import NavbarImg from "../../assets/NAVBAR.png"
import bg from "../../assets/navbar_bg.png";
import { Link, useLocation } from "react-router-dom";
import translation from "../../translations";

export function Navbar() {
  const location = useLocation().pathname;
  return (
    <>
      <div className="header">
        <img className="background" src={bg} />
        <a className="logo" href="/">
          <img src={Logo} alt="" />
        </a>
      </div>
      <nav className="navbar">
        <img src={NavbarImg} alt="" />
        <Link to="/" className={location == "/" ? "active" : ""}>
          {translation.nav_home}
        </Link>

        <Link
          to="/services"
          className={location.includes("/services") ? "active" : ""}
        >
          {translation.nav_services}
        </Link>
        <Link
          to="/journal"
          className={location.includes("/journal") ? "active" : ""}
        >
          {translation.nav_journal}
        </Link>
        <Link
          to="/workshop"
          className={location.includes("/workshop") ? "active" : ""}
        >
          {translation.nav_workshop}
        </Link>
        <Link
          to="/tactics"
          className={location.includes("/tactics") ? "active" : ""}
        >
          {translation.nav_tactics}
        </Link>
        <Link to="/contact" className={location == "/contact" ? "active" : ""}>
          {translation.nav_contact}
        </Link>
      </nav>
    </>
  );
}
