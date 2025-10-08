import { useState, useEffect } from 'react';
import { BookOpen, Users, ClipboardCheck, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import './inicio.css';

export default function Inicio() {
    const [stats, setStats] = useState({
        totalCursos: 0,
        totalEstudiantes: 0,
        totalInscripciones: 0,
        cursosActivos: 0
    });

    const [cursosRecientes, setCursosRecientes] = useState([]);
    const [inscripcionesRecientes, setInscripcionesRecientes] = useState([]);

    useEffect(() => {

        const cursos = JSON.parse(localStorage.getItem('cursos') || '[]');
        const estudiantes = JSON.parse(localStorage.getItem('estudiantes') || '[]');
        const inscripciones = JSON.parse(localStorage.getItem('inscripciones') || '[]');

        setStats({
            totalCursos: cursos.length,
            totalEstudiantes: estudiantes.length,
            totalInscripciones: inscripciones.length,
            cursosActivos: cursos.length 
        });
        const cursosConEstudiantes = cursos.map(curso => {
            const cantidadEstudiantes = inscripciones.filter(
                i => i.cursoId === curso.id
            ).length;
            return {
                ...curso,
                estudiantes: cantidadEstudiantes
            };
        });


        const topCursos = cursosConEstudiantes
            .sort((a, b) => b.estudiantes - a.estudiantes)
            .slice(0, 3);
        
        setCursosRecientes(topCursos);


        setInscripcionesRecientes(inscripciones.slice(-3).reverse());
    }, []);

    return (
        <div className="dashboard-container">
            <div className="dashboard-wrapper">
                
                <div className="dashboard-header">
                    <h1 className="dashboard-titulo">
                        Bienvenido al Sistema de Gestión Académica
                    </h1>
                    <p className="dashboard-subtitulo">
                        Gestiona cursos, estudiantes e inscripciones desde un solo lugar
                    </p>
                </div>

               
                <div className="stats-grid">
                    <Link to="/cursos" style={{ textDecoration: 'none' }}>
                        <div className="stat-card">
                            <div className="stat-icon stat-icon-blue">
                                <BookOpen size={32} />
                            </div>
                            <div className="stat-info">
                                <p className="stat-label">Total Cursos</p>
                                <p className="stat-value">{stats.totalCursos}</p>
                            </div>
                        </div>
                    </Link>

                    <Link to="/estudiantes" style={{ textDecoration: 'none' }}>
                        <div className="stat-card">
                            <div className="stat-icon stat-icon-green">
                                <Users size={32} />
                            </div>
                            <div className="stat-info">
                                <p className="stat-label">Estudiantes</p>
                                <p className="stat-value">{stats.totalEstudiantes}</p>
                            </div>
                        </div>
                    </Link>

                    <Link to="/inscripcion" style={{ textDecoration: 'none' }}>
                        <div className="stat-card">
                            <div className="stat-icon stat-icon-yellow">
                                <ClipboardCheck size={32} />
                            </div>
                            <div className="stat-info">
                                <p className="stat-label">Inscripciones</p>
                                <p className="stat-value">{stats.totalInscripciones}</p>
                            </div>
                        </div>
                    </Link>

                    <Link to="/cursos" style={{ textDecoration: 'none' }}>
                        <div className="stat-card">
                            <div className="stat-icon stat-icon-pink">
                                <TrendingUp size={32} />
                            </div>
                            <div className="stat-info">
                                <p className="stat-label">Cursos Activos</p>
                                <p className="stat-value">{stats.cursosActivos}</p>
                            </div>
                        </div>
                    </Link>
                </div>

                
                <div className="content-grid">
                    {/* Cursos Populares */}
                    <div className="content-card">
                        <div className="content-header">
                            <h2 className="content-titulo">Cursos Populares</h2>
                            <Link to="/cursos" className="content-link">Ver todos →</Link>
                        </div>
                        <div className="content-list">
                            {cursosRecientes.length > 0 ? (
                                cursosRecientes.map(curso => (
                                    <div key={curso.id} className="curso-item">
                                        <h3 className="curso-titulo">{curso.titulo}</h3>
                                        <p className="curso-profesor">Profesor: {curso.profesor}</p>
                                        <p className="curso-estudiantes">
                                            {curso.estudiantes} {curso.estudiantes === 1 ? 'estudiante inscrito' : 'estudiantes inscritos'}
                                        </p>
                                    </div>
                                ))
                            ) : (
                                <p className="mensaje-vacio">No hay cursos registrados</p>
                            )}
                        </div>
                    </div>

                    {/* Inscripciones Recientes */}
                    <div className="content-card">
                        <div className="content-header">
                            <h2 className="content-titulo">Inscripciones Recientes</h2>
                            <Link to="/inscripcion" className="content-link">Ver todas →</Link>
                        </div>
                        <div className="content-list">
                            {inscripcionesRecientes.length > 0 ? (
                                inscripcionesRecientes.map(inscripcion => (
                                    <div key={inscripcion.id} className="inscripcion-item">
                                        <h3 className="inscripcion-estudiante">{inscripcion.estudianteNombre}</h3>
                                        <p className="inscripcion-curso">Curso: {inscripcion.cursoTitulo}</p>
                                        <p className="inscripcion-fecha">{inscripcion.fechaInscripcion}</p>
                                    </div>
                                ))
                            ) : (
                                <p className="mensaje-vacio">No hay inscripciones registradas</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Acciones Rápidas */}
                <div className="acciones-rapidas">
                    <h2 className="acciones-titulo">Acciones Rápidas</h2>
                    <div className="acciones-grid">
                        <Link to="/cursos" style={{ textDecoration: 'none' }}>
                            <button className="accion-btn accion-btn-blue">
                                + Nuevo Curso
                            </button>
                        </Link>
                        <Link to="/estudiantes" style={{ textDecoration: 'none' }}>
                            <button className="accion-btn accion-btn-green">
                                + Nuevo Estudiante
                            </button>
                        </Link>
                        <Link to="/inscripcion" style={{ textDecoration: 'none' }}>
                            <button className="accion-btn accion-btn-yellow">
                                + Nueva Inscripción
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}