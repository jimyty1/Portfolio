import './css/App.css';
import { default as Menu } from './pages/Menu.js';
import {Route, Routes} from "react-router-dom"

function App() {
  return (
    <Routes>
      <Route path = "/" element = {<Menu />} />
    </Routes>
  );
}
export default App;
