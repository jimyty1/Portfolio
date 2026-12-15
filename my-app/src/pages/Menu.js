import '../css/Menu.css';
import '../fonts/Bayon-Regular.ttf';
import '../fonts/AvenirLTStd-Black.otf';
import '../fonts/Amelaryas.otf';
import { Link } from 'react-router-dom';
import EyeButton from '../components/EyeButton';

function Menu({ fillColor, onCycleFillColor }) {
  return (
    <div className="menu-box">
      <EyeButton fillColor={fillColor} onCycleFillColor={onCycleFillColor} />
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
