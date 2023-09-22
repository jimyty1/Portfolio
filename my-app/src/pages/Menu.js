import '../css/Menu.css';
import '../css/eye.css';
import '../js/eyescript.js';
import '../fonts/Bayon-Regular.ttf';
import '../fonts/AvenirLTStd-Black.otf';
import '../fonts/Amelaryas.otf';
import { Link } from 'react-router-dom';

function Menu() {
  return (
    <div className="menu-box">
      <div className="menu-position">
        <Link to = "/about">
          <div className="text-box">
            <div className="menu-text a">
              ABOUT
            </div>
          </div>
        </Link>

        <Link to = "/contact">
          <div className="text-box d">
            <div className="menu-text b">
              CONTACT
            </div>
          </div>
        </Link>

        <Link to = "/projects">
          <div className="text-box d">
            <div className="menu-text c">
              PROJECTS
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default Menu;