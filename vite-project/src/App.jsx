import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Loginpage from './components/loginpage';
import Dashboard from './components/dashBoard';

function App() {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  return (
    <Router>
      <h1 className="text-center text-2xl font-bold mt-4">Mini Project</h1>
      <Routes>
        <Route path="/" element={<Loginpage />} />
        <Route
          path="/dashboard"
          element={isLoggedIn ? <Dashboard /> : <Navigate to="/" replace />}
        />
      </Routes>
    </Router>
  );
}

export default App;
