import { HashRouter } from 'react-router-dom';
import './App.css';
import AppRouter from './components/AppRouter';
import Navigation from './components/Navigation';

function App() {
  return (
    <HashRouter>
      <Navigation />
      <AppRouter />
    </HashRouter>
  );
}

export default App;
