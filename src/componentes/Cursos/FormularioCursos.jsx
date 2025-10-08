import { useContext, useState,useEffect } from "react"
import { CursosContext } from "../../context/CursosContext";
import useInput from "../../hooks/UseInput";
import './cursos.css'
import Alerta from 'sweetalert2';

export default function FormularioCursos({curso,esModal,cerrarModal}){
    const {listaCursos,setListaCursos} = useContext(CursosContext);
    const [mostrarFormulario,setMostrarFormulario] = useState(false);
  
    useEffect(() => {
          if (esModal) {
                setMostrarFormulario(true); // o la lógica que tengas
          }
    }, [esModal]);

    const mostrarAgregarCurso = () => {
        setMostrarFormulario(!mostrarFormulario); // Cambia entre true y false
    };


    const titulo = useInput(curso ? curso.titulo : "");
    const descripcion = useInput(curso ? curso.descripcion : "");
    const categoria = useInput(curso ? curso.categoria : "");
    const profesor = useInput(curso ? curso.profesor : "");
        const enviarFormulario = (e) =>{
            e.preventDefault();
           
            if(curso){
                const cursoActualizado = listaCursos.map(listaCurso => 
                    listaCurso.id === curso.id
                    ?{...listaCurso, titulo:titulo.valor,descripcion:descripcion.valor,categoria:categoria.valor,profesor:profesor.valor} 
                    :listaCurso
                )
                setListaCursos(cursoActualizado);
                cerrarModal();
                   Alerta.fire(
                        '¡Actualizado!',
                        'El curso fue actualizado correctamente.',
                        'success'
                    );
            }else{
                const nuevoCurso = {
                    id: crypto.randomUUID(), 
                    titulo: titulo.valor,
                    descripcion: descripcion.valor,
                    categoria: categoria.valor,
                    profesor: profesor.valor
                };
                 setListaCursos([...listaCursos, nuevoCurso]);
                mostrarAgregarCurso();
                  Alerta.fire(
                        '¡Agregado!',
                        'El curso fue agregado correctamente.',
                        'success'
                    );
            }
           
            limpiarFormulario();
           
        }

        const limpiarFormulario = () => {
            titulo.reset();
            descripcion.reset();
            categoria.reset();
            profesor.reset();
        }
         const canceleEdicion = () => {
            cerrarModal(); 
            limpiarFormulario();
            
            
        };
    return(
        <div>
              {!esModal && (
                    <div className="contenedor-btn-agregarCurso">
                        <button className="btn-agregar-curso" onClick={mostrarAgregarCurso}> Agregar curso</button>
                    </div>
                    
              )}
            
           { mostrarFormulario && (
            <div className="formulario-container">
                <form className="formulario" onSubmit={enviarFormulario}>
                <input 
                    type="text"
                    placeholder="Nombre del curso"
                    value={titulo.valor}
                    onChange={titulo.onChange} 
                />
                <br/>
                <input 
                    type="text"
                    placeholder="Descripción"
                    value={descripcion.valor}
                    onChange={descripcion.onChange} 
                />
                <br/>
                <input 
                    type="text"
                    placeholder="Categoría"
                    value={categoria.valor}
                    onChange={categoria.onChange} 
                />
                <br/>
                <input 
                    type="text"
                    placeholder="Profesor(a)"
                    value={profesor.valor}
                    onChange={profesor.onChange} 
                />
                <div className="formulario-botones">
                    <button type="submit">{curso ? 'Actualizar' : 'Guardar'}</button>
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