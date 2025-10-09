import '../Cursos/listaCursos.css';
import { useContext, useState } from "react"
import { EstudiantesContext } from '../../context/EstudiantesContext';
import Modal from '../Modal/Modal';
import FormularioEstudiantes from './FormularioEstudiantes';
import Alerta from 'sweetalert2';

export default function ListaEstudiantes() {

    const {listaEstudiantes,setListaEstudiantes} = useContext(EstudiantesContext);
    const [estudiante,setEstudiante] = useState();
    const [modalAbierto, setModalAbierto] = useState(false);
    const [busqueda, setBusqueda] = useState('');

    const estudiantesFiltrados = listaEstudiantes.filter(est => 
      est.nombre.toLowerCase().includes(busqueda.toLowerCase())
    );

    

    const [paginaActual, setPaginaActual] = useState(1);
    const estudiantesPorPagina = 5; 

   
    const indiceUltimoCurso = paginaActual * estudiantesPorPagina;
    const indicePrimerCurso = indiceUltimoCurso - estudiantesPorPagina;
    const estudiantesActuales = estudiantesFiltrados.slice(indicePrimerCurso, indiceUltimoCurso);
    
    
    const totalPaginas = Math.ceil(estudiantesFiltrados.length / estudiantesPorPagina);
 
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
    const elimineEstudiante = (idEstudiante, nombreEstudiante) => {
          Alerta.fire({
              title: '¿Estás seguro?',
              text: `Se eliminará  el estudiante "${nombreEstudiante}"`,
              icon: 'warning',
              showCancelButton: true,
              confirmButtonColor: '#ef4444',
              cancelButtonColor: '#6b7280',
              confirmButtonText: 'Sí, eliminar',
              cancelButtonText: 'Cancelar'
          }).then((result) => {
              if (result.isConfirmed) {
                    const listaEstudiantesActualizados = listaEstudiantes.filter(estudiante => estudiante.id !== idEstudiante);
                    setListaEstudiantes(listaEstudiantesActualizados);
                    const nuevasTotalPaginas = Math.ceil(listaEstudiantesActualizados.length / estudiantesPorPagina);
                      if (paginaActual > nuevasTotalPaginas && nuevasTotalPaginas > 0) {
                          setPaginaActual(nuevasTotalPaginas);
                      }
                  
                  Alerta.fire(
                      '¡Eliminado!',
                      'El estudiante ha sido eliminado.',
                      'success'
                  );
              }
          });
      };
      const editeEstudiante = (idEstudiante) =>{
        const estudiante = listaEstudiantes.find(estudiante => estudiante.id === idEstudiante);
        setEstudiante(estudiante);
        setModalAbierto(true);
      } 
      const cerrarModal = () =>{
        setModalAbierto(false);
        setEstudiante(null);
      }
    const numeroPaginas = [];
    for (let i = 1; i <= totalPaginas; i++) {
        numeroPaginas.push(i);
    }
  return (
    <>
      <div className="tabla-cursos-container">
        <div className="tabla-cursos-wrapper">
          <h1 className="tabla-cursos-titulo">Lista de Estudiantes</h1>
          <div className="buscador-estudiantes">
            <input
              type="text"
              placeholder="Buscar por nombre..."
              value={busqueda}
              onChange={(e) => {
                setBusqueda(e.target.value);
                setPaginaActual(1);
              }}
              className="input-buscador"
            />
          </div>
          
          <div className="tabla-desktop">
            <table className="tabla">
              <thead className="tabla-header">
                <tr>
                  <th>Nombre</th>
                  <th>Teléfono</th>
                  <th>correo</th>
                  <th>N° cédula</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody className="tabla-body">
                {estudiantesActuales.map((estudiante, index) => (
                  <tr key={index}>
                    <td className="columna-titulo">{estudiante.nombre}</td>
                    <td className="columna-descripcion">{estudiante.telefono}</td>
                    <td className="columna-categoria">
                      <span className="badge-categoria">{estudiante.correo}</span>
                    </td>
                    <td className="columna-profesor">{estudiante.identificacion}</td>
                    <td className="columna-acciones">
                      <button 
                        className="btn-editar"
                        onClick={() => editeEstudiante(estudiante.id)}
                      >
                        Editar
                      </button>
                      <button 
                        className="btn-eliminar"
                        onClick={() => elimineEstudiante(estudiante.id, estudiante.nombre)}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
             {listaEstudiantes.length > 0 && (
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

            
            {listaEstudiantes.length > 0 && (
                <div className="info-paginacion">
                    Mostrando {indicePrimerCurso + 1} - {Math.min(indiceUltimoCurso, listaEstudiantes.length)} de {listaEstudiantes.length} estudiantes
                </div>
            )}
          </div>
          
          {listaEstudiantes.length === 0 && (
            <div className="mensaje-vacio">
              <p>No hay estudiantes disponibles</p>
            </div>
          )}
        </div>
      </div>
      
        <Modal isOpen={modalAbierto} onClose={cerrarModal}>
            <h2 style={{marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: 'bold'}}>
                Editar Estudiante
            </h2>
            <FormularioEstudiantes
            estudiante={estudiante}
            esModal={true}
            cerrarModal={cerrarModal}
            />
        </Modal>
    </>
  );
}