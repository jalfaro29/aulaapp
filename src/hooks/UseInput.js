import { useState } from "react";

export default function useInput(valorInicial = ""){
    const [valor,setValor] = useState(valorInicial)

    const onChange = (e) => setValor(e.target.value)
    const reset = ()=> setValor(valorInicial)

    return {valor,onChange,reset}
}