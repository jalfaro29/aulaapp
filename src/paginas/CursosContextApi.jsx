import { CursosProvider } from "../context/CursosContext";
import Cursos from "../componentes/Cursos/Cursos";

export default function CursosContextApi(){
    return(
        //Envolver el componente del Provider
        <CursosProvider>
            <Cursos/>
        </CursosProvider>
    )
}