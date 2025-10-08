import './listaCursos.css';
import { useContext, useState } from "react"
import { CursosContext } from "../../context/CursosContext";
import Modal from '../Modal/Modal';
import FormularioCursos from './FormularioCursos';
import Alerta from 'sweetalert2';

export default function ListaCursos() {

    const {listaCursos,setListaCursos} = useContext(CursosContext);
    const [curso,setCurso] = useState();
    const [modalAbierto, setModalAbierto] = useState(false);

    
    const [paginaActual, setPaginaActual] = useState(1);
    const cursosPorPagina = 5; 

    
    const indiceUltimoCurso = paginaActual * cursosPorPagina;
    const indicePrimerCurso = indiceUltimoCurso - cursosPorPagina;
    const cursosActuales = listaCursos.slice(indicePrimerCurso, indiceUltimoCurso);
    
   
    const totalPaginas = Math.ceil(listaCursos.length / cursosPorPagina);

  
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


    const elimineCurso = (idCurso, nombreEstudiante) => {
              Alerta.fire({
                  title: '¿Estás seguro?',
                  text: `Se eliminará  el curso "${nombreEstudiante}"`,
                  icon: 'warning',
                  showCancelButton: true,
                  confirmButtonColor: '#ef4444',
                  cancelButtonColor: '#6b7280',
                  confirmButtonText: 'Sí, eliminar',
                  cancelButtonText: 'Cancelar'
              }).then((result) => {
                  if (result.isConfirmed) {
                       const listCursosActualizados = listaCursos.filter(curso => curso.id !== idCurso);
                      setListaCursos(listCursosActualizados);
                      const nuevasTotalPaginas = Math.ceil(listCursosActualizados.length / cursosPorPagina);
                        if (paginaActual > nuevasTotalPaginas && nuevasTotalPaginas > 0) {
                            setPaginaActual(nuevasTotalPaginas);
                        }
                      
                      Alerta.fire(
                          '¡Eliminado!',
                          'El curso ha sido eliminado.',
                          'success'
                      );
                  }
              });
          };
      const editeCurso = (idCurso) =>{
        const curso = listaCursos.find(curso => curso.id !== idCurso);
        setCurso(curso);
        setModalAbierto(true);
      } 
      const cerrarModal = () =>{
        setModalAbierto(false);
        setCurso(null);
      }
    const numeroPaginas = [];
    for (let i = 1; i <= totalPaginas; i++) {
        numeroPaginas.push(i);
    }
console.log('Lista de cursos',listaCursos);
  return (
    <>
      <div className="tabla-cursos-container">
        <div className="tabla-cursos-wrapper">
          <h1 className="tabla-cursos-titulo">Lista de Cursos</h1>
          
          {/* Vista de tabla para pantallas grandes */}
          <div className="tabla-desktop">
            <table className="tabla">
              <thead className="tabla-header">
                <tr>
                  <th>Título</th>
                  <th>Descripción</th>
                  <th>Categoría</th>
                  <th>Profesor</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody className="tabla-body">
                {cursosActuales.map((curso, index) => (
                  <tr key={index}>
                    <td className="columna-titulo">{curso.titulo}</td>
                    <td className="columna-descripcion">{curso.descripcion}</td>
                    <td className="columna-categoria">
                      <span className="badge-categoria">{curso.categoria}</span>
                    </td>
                    <td className="columna-profesor">{curso.profesor}</td>
                    <td className="columna-acciones">
                      <button 
                        className="btn-editar"
                        onClick={() => editeCurso(curso.id)}
                      >
                        Editar
                      </button>
                      <button 
                        className="btn-eliminar"
                        onClick={() => elimineCurso(curso.id, curso.titulo)}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
             {listaCursos.length > 0 && (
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
            )}

            {/* Info de paginación */}
            {listaCursos.length > 0 && (
                <div className="info-paginacion">
                    Mostrando {indicePrimerCurso + 1} - {Math.min(indiceUltimoCurso, listaCursos.length)} de {listaCursos.length} cursos
                </div>
            )}
          </div>
          {/* Mensaje cuando no hay cursos */}
          {listaCursos.length === 0 && (
            <div className="mensaje-vacio">
              <p>No hay cursos disponibles</p>
            </div>
          )}
        </div>
      </div>
       {/* Modal para editar */}
            <Modal isOpen={modalAbierto} onClose={cerrarModal}>
                <h2 style={{marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: 'bold'}}>
                    Editar Curso
                </h2>
                <FormularioCursos 
                    curso={curso}
                    esModal={true}
                    cerrarModal={cerrarModal}
                />
            </Modal>
    </>
  );
}