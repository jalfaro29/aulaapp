import { useContext } from 'react';
import { CursosContext } from '../context/CursosContext';
import { EstudiantesContext } from '../context/EstudiantesContext';

export const UseContextCompleto = () => {
    const cursos = useContext(CursosContext);
    const estudiantes = useContext(EstudiantesContext);

    if (!cursos || !estudiantes) {
        throw new Error('UseContextCompleto debe ser usado dentro de los Providers');
    }

    return {
        // Cursos
        listaCursos: cursos.listaCursos,
        setListaCursos: cursos.setListaCursos,
        
        // Estudiantes
        listaEstudiantes: estudiantes.listaEstudiantes,
        setListaEstudiantes: estudiantes.setListaEstudiantes,
    };
};