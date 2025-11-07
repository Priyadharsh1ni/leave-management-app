import logo from './logo.svg';
import './App.css';
import RouteConfig from './pages/routeConfig'
import { BrowserRouter } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <RouteConfig/>
   </BrowserRouter>
  );
}

export default App;
