import { useState, useEffect } from 'react';
import { Calendar, Upload, BookOpen, FileText, Clock } from 'lucide-react';
import Alerta from 'sweetalert2';
import './gestionTareas.css';

export default function GestionTareas() {
    const [cursos, setCursos] = useState([]);
    const [cursoSeleccionado, setCursoSeleccionado] = useState('');
    const [tareas, setTareas] = useState([]);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);


    const [nuevaTarea, setNuevaTarea] = useState({
        titulo: '',
        descripcion: '',
        tipo: 'tarea',
        semana: 1,
        fechaVencimiento: '',
        archivoPermitido: 'todos',
        puntos: 100
    });

    useEffect(() => {
        cargarDatos();
    }, []);

    const cargarDatos = () => {
        const cursosGuardados = localStorage.getItem('cursos');
        const tareasGuardadas = localStorage.getItem('tareas');

        if (cursosGuardados) {
            setCursos(JSON.parse(cursosGuardados));
        }

        if (tareasGuardadas) {
            setTareas(JSON.parse(tareasGuardadas));
        }
    };

    const handleCrearTarea = (e) => {
        e.preventDefault();

        if (!cursoSeleccionado) {
            alert('Debes seleccionar un curso');
            return;
        }

        const tarea = {
            id: crypto.randomUUID(),
            cursoId: cursoSeleccionado,
            ...nuevaTarea,
            fechaCreacion: new Date().toISOString(),
            entregas: []
        };

        const nuevasTareas = [...tareas, tarea];
        setTareas(nuevasTareas);
        localStorage.setItem('tareas', JSON.stringify(nuevasTareas));

       
        setNuevaTarea({
            titulo: '',
            descripcion: '',
            tipo: 'tarea',
            semana: 1,
            fechaVencimiento: '',
            archivoPermitido: 'todos',
            puntos: 100
        });
        setMostrarFormulario(false);
          Alerta.fire(
                '¡Agregada!',
                'Se ha creado la tarea correctamente.',
                'success'
            );
    };

    const obtenerFechaActual = () => {
        const fecha = new Date();
        const year = fecha.getFullYear();
        const month = String(fecha.getMonth() + 1).padStart(2, '0');
        const day = String(fecha.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    const tareasPorSemana = (semana) => {
        return tareas.filter(t => 
            t.cursoId === cursoSeleccionado && 
            t.semana === semana
        );
    };

    const estaVencida = (fechaVencimiento) => {
        return new Date(fechaVencimiento) < new Date();
    };

    const elimineTarea = (idTarea, tituloTarea) => {
                  Alerta.fire({
                      title: '¿Estás seguro?',
                      text: `Se eliminará la tarea "${tituloTarea}"`,
                      icon: 'warning',
                      showCancelButton: true,
                      confirmButtonColor: '#ef4444',
                      cancelButtonColor: '#6b7280',
                      confirmButtonText: 'Sí, eliminar',
                      cancelButtonText: 'Cancelar'
                  }).then((result) => {
                      if (result.isConfirmed) {
                            const nuevasTareas = tareas.filter(t => t.id !== idTarea);
                            setTareas(nuevasTareas);
                            localStorage.setItem('tareas', JSON.stringify(nuevasTareas));
                          
                          Alerta.fire(
                              '¡Eliminada!',
                              'La tarea ha sido eliminada.',
                              'success'
                          );
                      }
                  });
              };

    const semanas = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16];

    return (
        <div className="gestion-tareas-container">
            <div className="gestion-tareas-wrapper">
                <h1 className="gestion-titulo">Gestión de Tareas y Lecturas</h1>

                
                <div className="selector-curso-card">
                    <label className="selector-label">Seleccionar Curso:</label>
                    <div className="selector-grupo">
                        <select 
                            className="selector-curso"
                            value={cursoSeleccionado}
                            onChange={(e) => setCursoSeleccionado(e.target.value)}
                        >
                            <option value="">-- Selecciona un curso --</option>
                            {cursos.map(curso => (
                                <option key={curso.id} value={curso.id}>
                                    {curso.titulo} - {curso.profesor}
                                </option>
                            ))}
                        </select>

                        {cursoSeleccionado && (
                            <button 
                                className="btn-nueva-tarea"
                                onClick={() => setMostrarFormulario(!mostrarFormulario)}
                            >
                                + Nueva Tarea/Lectura
                            </button>
                        )}
                    </div>
                </div>

               
                {mostrarFormulario && (
                    <div className="formulario-tarea-card">
                        <h2 className="form-titulo">Crear Nueva Asignación</h2>
                        <div className="form-tarea">
                            <div className="form-group">
                                <label>Tipo:</label>
                                <div className="radio-group">
                                    <label className="radio-label">
                                        <input 
                                            type="radio"
                                            value="tarea"
                                            checked={nuevaTarea.tipo === 'tarea'}
                                            onChange={(e) => setNuevaTarea({...nuevaTarea, tipo: e.target.value})}
                                        />
                                        <FileText size={18} /> Tarea
                                    </label>
                                    <label className="radio-label">
                                        <input 
                                            type="radio"
                                            value="lectura"
                                            checked={nuevaTarea.tipo === 'lectura'}
                                            onChange={(e) => setNuevaTarea({...nuevaTarea, tipo: e.target.value})}
                                        />
                                        <BookOpen size={18} /> Lectura
                                    </label>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Título:</label>
                                <input 
                                    type="text"
                                    className="form-input"
                                    value={nuevaTarea.titulo}
                                    onChange={(e) => setNuevaTarea({...nuevaTarea, titulo: e.target.value})}
                                    placeholder="Ej: Tarea 1 - Arrays en JavaScript"
                                />
                            </div>

                            <div className="form-group">
                                <label>Descripción:</label>
                                <textarea 
                                    className="form-textarea"
                                    value={nuevaTarea.descripcion}
                                    onChange={(e) => setNuevaTarea({...nuevaTarea, descripcion: e.target.value})}
                                    rows="4"
                                    placeholder="Describe la tarea o lectura..."
                                />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Semana:</label>
                                    <select 
                                        className="form-select"
                                        value={nuevaTarea.semana}
                                        onChange={(e) => setNuevaTarea({...nuevaTarea, semana: parseInt(e.target.value)})}
                                    >
                                        {semanas.map(s => (
                                            <option key={s} value={s}>Semana {s}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label>Fecha de Vencimiento:</label>
                                    <input 
                                        type="date"
                                        className="form-input"
                                        value={nuevaTarea.fechaVencimiento}
                                        onChange={(e) => setNuevaTarea({...nuevaTarea, fechaVencimiento: e.target.value})}
                                        min={obtenerFechaActual()}
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Tipo de Archivo Permitido:</label>
                                    <select 
                                        className="form-select"
                                        value={nuevaTarea.archivoPermitido}
                                        onChange={(e) => setNuevaTarea({...nuevaTarea, archivoPermitido: e.target.value})}
                                    >
                                        <option value="todos">Todos los archivos</option>
                                        <option value="pdf">Solo PDF</option>
                                        <option value="word">Solo Word (.doc, .docx)</option>
                                        <option value="excel">Solo Excel (.xls, .xlsx)</option>
                                        <option value="imagen">Solo Imágenes (.jpg, .png)</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label>Puntos:</label>
                                    <input 
                                        type="number"
                                        className="form-input"
                                        value={nuevaTarea.puntos}
                                        onChange={(e) => setNuevaTarea({...nuevaTarea, puntos: parseInt(e.target.value)})}
                                        min="0"
                                        max="100"
                                    />
                                </div>
                            </div>

                            <div className="form-buttons">
                                <button 
                                    type="button"
                                    className="btn-guardar"
                                    onClick={handleCrearTarea}
                                >
                                    Crear Asignación
                                </button>
                                <button 
                                    type="button" 
                                    className="btn-cancelar"
                                    onClick={() => setMostrarFormulario(false)}
                                >
                                    Cancelar
                                </button>
                            </div>
                        </div>
                    </div>
                )}


                {cursoSeleccionado && (
                    <div className="tablero-semanal">
                        <div className="tablero-header">
                            <h2 className="tablero-titulo">
                                <Calendar size={24} /> Tablero de Tareas por Semanas
                            </h2>
                        </div>

                        <div className="semanas-grid">
                            {semanas.map(semana => {
                                const tareasDeEstaSemana = tareasPorSemana(semana);
                                return (
                                    <div key={semana} className="semana-card">
                                        <div className="semana-header">
                                            <h3>Semana {semana}</h3>
                                            <span className="badge-count">
                                                {tareasDeEstaSemana.length}
                                            </span>
                                        </div>

                                        <div className="tareas-lista">
                                            {tareasDeEstaSemana.length > 0 ? (
                                                tareasDeEstaSemana.map(tarea => (
                                                    <div 
                                                        key={tarea.id} 
                                                        className={`tarea-item ${estaVencida(tarea.fechaVencimiento) ? 'vencida' : ''} ${tarea.tipo}`}
                                                    >
                                                        <div className="tarea-header-item">
                                                            <div className="tarea-tipo-icon">
                                                                {tarea.tipo === 'tarea' ? (
                                                                    <FileText size={16} />
                                                                ) : (
                                                                    <BookOpen size={16} />
                                                                )}
                                                            </div>
                                                            <h4 className="tarea-titulo">{tarea.titulo}</h4>
                                                        </div>

                                                        <p className="tarea-descripcion">{tarea.descripcion}</p>

                                                        <div className="tarea-info">
                                                            <span className="info-item">
                                                                <Clock size={14} />
                                                                {new Date(tarea.fechaVencimiento).toLocaleDateString()}
                                                            </span>
                                                            <span className="info-item">
                                                                <Upload size={14} />
                                                                {tarea.archivoPermitido}
                                                            </span>
                                                            <span className="info-item-puntos">
                                                                {tarea.puntos} pts
                                                            </span>
                                                        </div>

                                                        <div className="tarea-acciones">
                                                            <button className="btn-ver">Ver Detalles</button>
                                                            <button 
                                                                className="btn-eliminar-pequeno"
                                                                onClick={() => elimineTarea(tarea.id,tarea.titulo)}
                                                            >
                                                                Eliminar
                                                            </button>
                                                        </div>
                                                    </div>
                                                ))
                                            ) : (
                                                <p className="sin-tareas">No hay tareas para esta semana</p>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {!cursoSeleccionado && (
                    <div className="mensaje-seleccionar">
                        <Calendar size={48} />
                        <p>Selecciona un curso para ver y gestionar las tareas</p>
                    </div>
                )}
            </div>
        </div>
    );
}