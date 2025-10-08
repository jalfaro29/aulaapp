import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Inicio from './componentes/Inicio/Inicio';
import CursosContextApi from './paginas/CursosContextApi';
import EstudiantesContextApi from './paginas/EstudiantesContextApi';
import InscripcionCursos from './componentes/InscripcionCursos/InscripcionCursos';
import GestionTareas from './componentes/Tareas/GestionTareas';
import { BookOpen, Users, ClipboardCheck, ClipboardList, Home,GraduationCap } from 'lucide-react';
import './App.css'; 

function App() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  const mostrarMenu = () => {
    setMenuAbierto(!menuAbierto);
  };

  const cerrarMenu = () => {
    setMenuAbierto(false);
  };

  return (

      <Router>
        <nav className="navbar">
          <div className="nav-container">
            {/* Logo */}
            <Link to="/" className="nav-logo" onClick={cerrarMenu}>
              <GraduationCap size={20}  />
              <span>MiAula</span>
            </Link>

            {/* Botón hamburguesa */}
            <button 
              className="nav-toggle" 
              onClick={mostrarMenu}
              aria-label="Toggle menu"
            >
              {menuAbierto ? '✕' : '☰'}
            </button>

            {/* Links de navegación */}
            <div className={`nav-menu ${menuAbierto ? 'active' : ''}`}>
              <Link to="/" className="nav-link" onClick={cerrarMenu}>
                <Home size={20} />
                <span>Inicio</span>
              </Link>
              <Link to="/cursos" className="nav-link" onClick={cerrarMenu}>
                <BookOpen size={20} />
                <span>Cursos</span>
              </Link>
              <Link to="/estudiantes" className="nav-link" onClick={cerrarMenu}>
                <Users size={20} />
                <span>Estudiantes</span>
              </Link>
              <Link to="/inscripcion" className="nav-link" onClick={cerrarMenu}>
                <ClipboardCheck size={20} />
                <span>Inscripción a cursos</span>
              </Link>
               <Link to="/tareas" className="nav-link" onClick={cerrarMenu}>
                <ClipboardList size={20} />
                <span>Gestión de Tareas</span>
              </Link>
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/cursos" element={<CursosContextApi />} />
          <Route path="/estudiantes" element={<EstudiantesContextApi />} />
          <Route path="/inscripcion" element={<InscripcionCursos />} />
          <Route path="/tareas" element={<GestionTareas />} />

        </Routes>
      </Router>
  );
}

export default App;