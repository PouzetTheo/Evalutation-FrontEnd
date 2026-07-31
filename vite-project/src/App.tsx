import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import HomePage from './pages/HomePage';
import MuseumDetailsPage from './pages/MuseumDetailsPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<HomePage />}
        />

        <Route
          path="/details/:id"
          element={<MuseumDetailsPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;