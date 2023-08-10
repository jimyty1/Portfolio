import '../css/Menu.css';
import '../js/script.js';
import '../fonts/Bayon-Regular.ttf';
import { Link } from 'react-router-dom';

function Menu() {
  return (
    <div className="menu-box">
      <div className="menu-position">
        <Link to = "/about">
          <div className="text-box">
            <div className="menu-text a">
              About
            </div>
          </div>
        </Link>
        
        <Link to = "/contact">
          <div className="text-box d">
            <div className="menu-text b">
              Contact
            </div>
          </div>
        </Link>
        
        <Link to = "/projects">
          <div className="text-box d">
            <div className="menu-text c">
              Projects
            </div>
          </div>
        </Link>
        
      </div>
    </div>
  );
}

export default Menu;