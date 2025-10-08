import { createContext, useState, useEffect } from "react";

//Crear contexto
export const EstudiantesContext = createContext();

export  function EstudiantesProvider({children}){

 
    const [listaEstudiantes,setListaEstudiantes] = useState([]);
     useEffect(() => {
        const estudiantesGuardados = localStorage.getItem('estudiantes');
        if (estudiantesGuardados) {
            try {
                const estudiantes = JSON.parse(estudiantesGuardados);
                setListaEstudiantes(estudiantes);
            } catch (error) {
                console.error('Error al cargar los estudiantes:', error);
            }
        }
        
    }, []);
    
    useEffect(() => {
        if (listaEstudiantes.length > 0) {
            localStorage.setItem('estudiantes', JSON.stringify(listaEstudiantes));
        } else {
            localStorage.removeItem('estudiantes');
        }
    }, [listaEstudiantes]);
    

    return(
        <EstudiantesContext.Provider value={{listaEstudiantes, setListaEstudiantes}}>
            {children}
        </EstudiantesContext.Provider>
    )

}