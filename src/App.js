import {  HashRouter as Router , Routes, Route } from 'react-router-dom'; 
import Navbar from './components/NavBar';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import { AppProvider } from './context/AppContext';

function App() {
  return (
    <AppProvider>
      <Router>
        <Navbar />
        <div className="container mt-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;