import { CursosProvider } from "../context/CursosContext";
import { EstudiantesProvider } from "../context/EstudiantesContext";
import InscripcionCursos from "../componentes/InscripcionCursos/InscripcionCursos";
export default function AppProviders() {
    return (
        <CursosProvider>
            <EstudiantesProvider>
               <InscripcionCursos/>
            </EstudiantesProvider>
        </CursosProvider>
    );
}