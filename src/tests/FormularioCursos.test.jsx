import { render, screen, fireEvent } from "@testing-library/react";
import FormularioCursos from "../componentes/Cursos/FormularioCursos";
import { CursosContext } from "../context/CursosContext";
import * as React from 'react';

jest.mock('sweetalert2', () => ({
    fire: jest.fn()
}));

describe("FormularioCursos", () => {
    const mockCursosValue = {
        listaCursos: [],
        setListaCursos: jest.fn()
    };

    test("Renderiza el titulo y los inputs", () => {
        render(
            <CursosContext.Provider value={mockCursosValue}>
                <FormularioCursos />
            </CursosContext.Provider>
        );
        
        expect(screen.getByRole("button", { name: /Agregar curso/i })).toBeInTheDocument();
        const btnAgregar = screen.getByRole("button", { name: /Agregar curso/i });
        fireEvent.click(btnAgregar);
        expect(screen.getByPlaceholderText(/Nombre del curso/i)).toBeInTheDocument();
        expect(screen.getByPlaceholderText(/Descripción/i)).toBeInTheDocument();
        expect(screen.getByPlaceholderText(/Categoría/i)).toBeInTheDocument();
        expect(screen.getByPlaceholderText(/Profesor\(a\)/i)).toBeInTheDocument();
        expect(screen.getByRole("button", { name: /Guardar/i })).toBeInTheDocument();
    });
});