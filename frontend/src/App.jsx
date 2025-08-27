import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import PrivateRoute from './routes/PrivateRoute';
import PublicRoute from './routes/PublicRoute';
import Productos from './pages/Productos';
import Usuarios from './pages/Usuarios';
import Login from './pages/Login';
import Registro from './pages/Registro';
import Inicio from './pages/Inicio';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route element={<PublicRoute />}>
          <Route path="/inicio-sesion" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
        </Route>
        <Route element={<PrivateRoute />}>
          <Route path="/productos/*" element={<Productos />} />
          <Route path="/usuarios/*" element={<Usuarios />} />
        </Route>
        <Route path="/" element={<Inicio />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
