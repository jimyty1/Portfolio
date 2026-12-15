import '../css/Menu.css';
import '../css/eye.css';
import '../js/eyescript.js';
import '../fonts/Bayon-Regular.ttf';
import '../fonts/AvenirLTStd-Black.otf';
import '../fonts/Amelaryas.otf';
import { Link } from 'react-router-dom';

function Menu({ fillColor, onCycleFillColor }) {
  return (
    <div className="menu-box">
      <button
        className="eye-position"
        type="button"
        aria-label={`Change grid fill color. Current color ${fillColor}`}
        title="Click to change grid fill color"
        onClick={onCycleFillColor}
      >
        <div className="eye-outline" style={{ backgroundColor: fillColor }}>
          <div className="eye">
            <div className="pupil-container">
              <div className="pupil" />
            </div>
          </div>
        </div>
      </button>
      <div className="menu-position">
        <Link className="text-box menu-text menu-item-about" to="/about">
          ABOUT
        </Link>

        <Link className="text-box menu-text menu-item-contact" to="/contact">
          CONTACT
        </Link>

        <Link className="text-box menu-text menu-item-projects" to="/projects">
          PROJECTS
        </Link>
      </div>
    </div>
  );
}

export default Menu;