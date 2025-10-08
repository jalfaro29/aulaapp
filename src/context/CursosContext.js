import { createContext, useState, useEffect } from "react";

//Crear contexto
export const CursosContext = createContext();

export  function CursosProvider({children}){

 
    const [listaCursos,setListaCursos] = useState([]);
     useEffect(() => {
        const cursosGuardados = localStorage.getItem('cursos');
        if (cursosGuardados) {
            try {
                const cursos = JSON.parse(cursosGuardados);
                setListaCursos(cursos);
            } catch (error) {
                console.error('Error al cargar los cursos:', error);
            }
        }
        
    }, []);
    
    useEffect(() => {
        if (listaCursos.length > 0) {
            localStorage.setItem('cursos', JSON.stringify(listaCursos));
        } else {
            localStorage.removeItem('cursos');
        }
    }, [listaCursos]);
    

    return(
        <CursosContext.Provider value={{listaCursos, setListaCursos}}>
            {children}
        </CursosContext.Provider>
    )

}