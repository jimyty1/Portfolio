import './css/App.css';
import {Route, Routes} from "react-router-dom"
import { default as Menu } from './pages/Menu.js';
import { default as About } from './pages/About.js';
import { default as Contact } from './pages/Contact.js';
import { default as Projects } from './pages/Projects.js';
function App() {
  return (
    <Routes>
      <Route path = "/" element = {<Menu />} />
      <Route path = "/contact" element = {<Contact />} />
    </Routes>
  );
}
export default App;
