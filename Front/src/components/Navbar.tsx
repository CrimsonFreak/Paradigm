import Logo from "../assets/logo_main.svg";
import bg from "../assets/navbar_bg.png";
import { Link, useLocation } from "react-router-dom";
import translation from "../translations";

export function Navbar() {
  const location = useLocation().pathname;
  return (
    <nav className="navbar">
      <img className="background" src={bg} />
      <a className="logo" href="/">
        <img src={Logo} alt="" />
      </a>
      <div className="links">
        <Link to="/" className={location == "/" ? "active" : ""}>
          {translation.nav_home}
        </Link>

        <Link to="/game" className={location.includes("/game") ? "active" : ""}>
          {translation.nav_game}
        </Link>
        <Link
          to="/tactics"
          className={location.includes("/tactics") ? "active" : ""}
        >
          {translation.nav_tactics}
        </Link>
        <Link to="/fleet" className={location == "/fleet" ? "active" : ""}>
          {translation.nav_fleet}
        </Link>
      </div>
    </nav>
  );
}
