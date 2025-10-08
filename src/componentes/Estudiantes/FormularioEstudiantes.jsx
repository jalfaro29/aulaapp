import { useContext, useState,useEffect } from "react"
import { EstudiantesContext } from "../../context/EstudiantesContext";
import useInput from "../../hooks/UseInput";
import '../Cursos/cursos.css'
import Alerta from 'sweetalert2';

export default function FormularioEstudiantes({estudiante,esModal,cerrarModal}){
    const {listaEstudiantes,setListaEstudiantes} = useContext(EstudiantesContext);
    const [mostrarFormulario,setMostrarFormulario] = useState(false);
  
    useEffect(() => {
          if (esModal) {
                setMostrarFormulario(true); 
          }
    }, [esModal]);

    const mostrarAgregarEstudiante = () => {
        setMostrarFormulario(!mostrarFormulario); 
    };


    const nombre = useInput(estudiante ? estudiante.nombre : "");
    const telefono = useInput(estudiante ? estudiante.telefono : "");
    const correo = useInput(estudiante ? estudiante.correo : "");
    const identificacion = useInput(estudiante ? estudiante.identificacion : "");
        const enviarFormulario = (e) =>{
            e.preventDefault();
           
            if(estudiante){
                const cursoActualizado = listaEstudiantes.map(listaCurso => 
                    listaCurso.id === estudiante.id
                    ?{...listaCurso, nombre:nombre.valor,telefono:telefono.valor,correo:correo.valor,identificacion:identificacion.valor} 
                    :listaCurso
                )
                setListaEstudiantes(cursoActualizado);
                cerrarModal();
                  Alerta.fire(
                    '¡Actualizado!',
                    'El estudiante fue actualizado correctamente.',
                    'success'
                );
            }else{
                const nuevoCurso = {
                    id: crypto.randomUUID(), 
                    nombre: nombre.valor,
                    telefono: telefono.valor,
                    correo: correo.valor,
                    identificacion: identificacion.valor
                };
                 setListaEstudiantes([...listaEstudiantes, nuevoCurso]);
                mostrarAgregarEstudiante();
                Alerta.fire(
                    '¡Agregado!',
                    'El estudiante fue agregado correctamente.',
                    'success'
                );
            }
           
            limpiarFormulario();
           
        }

        const limpiarFormulario = () => {
            nombre.reset();
            telefono.reset();
            correo.reset();
            identificacion.reset();
        }
         const canceleEdicion = () => {
            cerrarModal(); 
            limpiarFormulario();
            
            
        };
    return(
        <div>
              {!esModal && (
                    <div className="contenedor-btn-agregarCurso">
                        <button className="btn-agregar-curso" onClick={mostrarAgregarEstudiante}> Agregar estudiante</button>
                    </div>
                    
              )}
            
           { mostrarFormulario && (
            <div className="formulario-container">
                <form className="formulario" onSubmit={enviarFormulario}>
                <input 
                    type="text"
                    placeholder="Nombre del estudiante"
                    value={nombre.valor}
                    onChange={nombre.onChange} 
                />
                <br/>
                <input 
                    type="tel"
                    placeholder="Número de teléfono"
                    value={telefono.valor}
                    onChange={telefono.onChange} 
                    pattern="\+506 [0-9]{4}-[0-9]{4}"
                />
                <br/>
                <input 
                    type="email"
                    placeholder="Correo"
                    value={correo.valor}
                    onChange={correo.onChange} 
                />
                <br/>
                <input 
                    type="text"
                    placeholder="Identificación del estudiante"
                    value={identificacion.valor}
                    onChange={identificacion.onChange} 
                />
                <div className="formulario-botones">
                    <button type="submit">{estudiante ? 'Actualizar' : 'Guardar'}</button>
                    {esModal && (
                        <button type="button" className="boton-cancelar" onClick={canceleEdicion}>
                            Cancelar
                        </button>
                    )}
                </div>
                </form>
             </div>)}
        </div>
        

    )
}