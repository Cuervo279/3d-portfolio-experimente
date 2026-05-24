import { Link } from "react-router-dom";
import "../css/Navbar.css";

function Navbar() {
  return (
    <nav className="nav">
      <ul>
        <li><Link to="/">Developer</Link></li>
        <li><Link to="/design">Design</Link></li>
        <li><Link to="/gamedev">Game Dev</Link></li>
        <li><Link to="/softengineer">Soft Engineer</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
