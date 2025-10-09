import { useState, useEffect } from 'react';
import './inscripcion.css';
import Alerta from 'sweetalert2';
import UseFechaActual from '../../hooks/UseFechaActual';
import { UseContextCompleto } from '../../hooks/UseContextCompleto';


export default function InscripcionCursos() {
    const { listaCursos, listaEstudiantes} = UseContextCompleto();
    const [inscripciones, setInscripciones] = useState([]);
    
    const [estudianteSeleccionado, setEstudianteSeleccionado] = useState('');
    const [cursoSeleccionado, setCursoSeleccionado] = useState('');
    const [fechaInscripcion, setFechaInscripcion,resetearFecha] = UseFechaActual();

    const [paginaActual, setPaginaActual] = useState(1);
    const inscripcionesPorPagina = 5; 

   
    const indiceUltimaInscripcion = paginaActual * inscripcionesPorPagina;
    const indicePrimeraInscripcion = indiceUltimaInscripcion - inscripcionesPorPagina;
    const inscripcionesActuales = inscripciones.slice(indicePrimeraInscripcion, indiceUltimaInscripcion);
    
    
    const totalPaginas = Math.ceil(inscripciones.length / inscripcionesPorPagina);

   
    const irAPagina = (numeroPagina) => {
        setPaginaActual(numeroPagina);
    };

    const paginaSiguiente = () => {
        if (paginaActual < totalPaginas) {
            setPaginaActual(paginaActual + 1);
        }
    };

    const paginaAnterior = () => {
        if (paginaActual > 1) {
            setPaginaActual(paginaActual - 1);
        }
    };

     useEffect(() => {
        const cargueDatos = (nombreVariable, guardeDato) => {
            const datos = localStorage.getItem(nombreVariable);
            if (datos) {
                try {
                    guardeDato(JSON.parse(datos));
                } catch (error) {
                    console.error(`Error al cargar ${nombreVariable}:`, error);
                    guardeDato([]);
                }
            }
        };

        cargueDatos('inscripciones', setInscripciones);
    }, []);

    const inscribirEstudiante = (e) => {
        e.preventDefault();

        if (!estudianteSeleccionado || !cursoSeleccionado) {
            Alerta.fire(
                    '¡Error!',
                    'Debe seleccionar un estudiante y un curso.',
                    'error'
                );
            return;
        }

        const estudiante = listaEstudiantes.find(
            e => e.id === estudianteSeleccionado
        );
        const curso = listaCursos.find(
            c => c.id === cursoSeleccionado
        );

        const yaInscrito = inscripciones.some(
            i => i.estudianteId === estudianteSeleccionado && 
                 i.cursoId === cursoSeleccionado
        );

        if (yaInscrito) {
                Alerta.fire(
                    '¡Error!',
                    'El estudiante ya está inscrito en este curso.',
                    'error'
                );
            return;
        }

        const nuevaInscripcion = {
            id: crypto.randomUUID(),
            estudianteId: estudiante.id,
            estudianteNombre: estudiante.nombre,
            estudianteCedula: estudiante.identificacion,
            cursoId: curso.id,
            cursoTitulo: curso.titulo,
            fechaInscripcion: fechaInscripcion
        };
         const nuevasInscripciones = [...inscripciones, nuevaInscripcion];
         setInscripciones(nuevasInscripciones);
         localStorage.setItem('inscripciones', JSON.stringify(nuevasInscripciones));
 
       Alerta.fire(
                    '¡Inscrito!',
                    'El estudiante fue inscrito con éxito.',
                    'success'
                );
        setEstudianteSeleccionado('');
        setCursoSeleccionado('');
        resetearFecha();
    };

    const elimineInscripcion = (id, nombreEstudiante) => {
        Alerta.fire({
            title: '¿Estás seguro?',
            text: `Se eliminará la inscripción de "${nombreEstudiante}"`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#ef4444',
            cancelButtonColor: '#6b7280',
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar'
        }).then((result) => {
            if (result.isConfirmed) {
                const nuevas = inscripciones.filter(i => i.id !== id);
                setInscripciones(nuevas);
                localStorage.setItem('inscripciones', JSON.stringify(nuevas));
                const nuevasTotalPaginas = Math.ceil(inscripcionesActuales.length / inscripcionesPorPagina);
                    if (paginaActual > nuevasTotalPaginas && nuevasTotalPaginas > 0) {
                        setPaginaActual(nuevasTotalPaginas);
                    }
                
                Alerta.fire(
                    '¡Eliminado!',
                    'La inscripción ha sido eliminada.',
                    'success'
                );
            }
        });
    };
    const numeroPaginas = [];
    for (let i = 1; i <= totalPaginas; i++) {
        numeroPaginas.push(i);
    }
    return (
        <div className="inscripcion-container">
            <h1 className="inscripcion-titulo">Inscripción de Estudiantes</h1>
            <div className="formulario-inscripcion">
                <h2>Nueva Inscripción</h2>
                <form onSubmit={inscribirEstudiante}>
                    <div className="form-group">
                        <label>Estudiante:</label>
                        <select 
                            value={estudianteSeleccionado}
                            onChange={(e) => setEstudianteSeleccionado(e.target.value)}
                            required
                        >
                            <option value="">Seleccione un estudiante</option>
                            {listaEstudiantes.map(estudiante => (
                                <option key={estudiante.id} value={estudiante.id}>
                                    {estudiante.nombre} - {estudiante.identificacion}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Curso:</label>
                        <select 
                            value={cursoSeleccionado}
                            onChange={(e) => setCursoSeleccionado(e.target.value)}
                            required
                        >
                            <option value="">Seleccione un curso</option>
                            {listaCursos.map(curso => (
                                <option key={curso.id} value={curso.id}>
                                    {curso.titulo} - {curso.profesor}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Fecha de Inscripción:</label>
                        <input 
                            type="date"
                            value={fechaInscripcion}
                            onChange={(e) => setFechaInscripcion(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="btn-inscribir">
                        Inscribir Estudiante
                    </button>
                </form>
            </div>

            <div className="tabla-inscripciones">
                <h2>Inscripciones Registradas ({inscripciones.length})</h2>
                
                {inscripciones.length === 0 ? (
                    <p className="mensaje-vacio">No hay inscripciones registradas</p>
                ) : (
                     <>
                        <table className="tabla">
                            <thead>
                                <tr>
                                    <th>Estudiante</th>
                                    <th>Cédula</th>
                                    <th>Curso</th>
                                    <th>Fecha</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {inscripcionesActuales.map(inscripcion => (
                                    <tr key={inscripcion.id}>
                                        <td>{inscripcion.estudianteNombre}</td>
                                        <td>{inscripcion.estudianteCedula}</td>
                                        <td>{inscripcion.cursoTitulo}</td>
                                        <td>{inscripcion.fechaInscripcion}</td>
                                        <td>
                                            <button 
                                                className="btn-eliminar"
                                                onClick={() => elimineInscripcion(inscripcion.id,inscripcion.estudianteNombre)}
                                            >
                                                Eliminar
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <div className="paginacion">
                            <button 
                                className="btn-paginacion"
                                onClick={paginaAnterior}
                                disabled={paginaActual === 1}
                            >
                                Anterior
                            </button>

                            <div className="numeros-pagina">
                                {numeroPaginas.map(numero => (
                                    <button
                                        key={numero}
                                        className={`btn-numero-pagina ${paginaActual === numero ? 'activo' : ''}`}
                                        onClick={() => irAPagina(numero)}
                                    >
                                        {numero}
                                    </button>
                                ))}
                            </div>

                            <button 
                                className="btn-paginacion"
                                onClick={paginaSiguiente}
                                disabled={paginaActual === totalPaginas}
                            >
                                Siguiente
                            </button>
                        </div>
                        <div className="info-paginacion">
                            Mostrando {indicePrimeraInscripcion + 1} - {Math.min(indiceUltimaInscripcion, inscripciones.length)} de {inscripciones.length} inscripciones
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}