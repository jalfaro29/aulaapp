import { EstudiantesProvider } from "../context/EstudiantesContext";
import Estudiantes from '../componentes/Estudiantes/Estudiantes';

export default function EstudiantesContextApi(){
    return(
        //Envolver el componente del Provider
        <EstudiantesProvider>
            <Estudiantes/>
        </EstudiantesProvider>
    )
}