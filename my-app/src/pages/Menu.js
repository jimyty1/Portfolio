import '../css/Menu.css';
import '../js/eyescript.js';
import '../fonts/Bayon-Regular.ttf';
import '../fonts/Amelaryas.otf';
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

      <div className="eye-position">
        <div className="eye-outline">
            <div className="eye">
              <div className="pupil-container">
                <div className="pupil">
                </div>
              </div>
            </div>
        </div>
      </div>

      <div className="desc-position">
        <div className="desc-title">
          Hi, Iam Juan!
          <div className="desc-text">
            
          </div>
        </div>
      </div>
    </div>
  );
}

export default Menu;