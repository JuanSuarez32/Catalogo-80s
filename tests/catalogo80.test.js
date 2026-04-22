const { Catalogo80, Recurso, SerieAnimada } = require('../src/catalogo80');

describe('Pruebas SOLID del Catálogo 80s', () => {
    let catalogo;

    beforeEach(() => {
        catalogo = new Catalogo80();
    });

    test('Debería agregar un Recurso genérico', () => {
        const musico = new Recurso(1, 'Madonna', 'Cantante');
        catalogo.agregar(musico);
        expect(catalogo.obtenerTodos()).toHaveLength(1);
    });

    test('Debería aplicar Polimorfismo con SerieAnimada', () => {
        const heman = new SerieAnimada(2, 'He-Man', 'Filmation');
        catalogo.agregar(heman);
        
        const items = catalogo.obtenerTodos();
        // El catálogo no sabe que es una serie, solo sabe que es un Recurso
        expect(items[0].render()).toContain('Animado por Filmation');
    });

    test('Debería fallar si se intenta agregar algo que no es un Recurso', () => {
        expect(() => {
            catalogo.agregar({ nombre: 'Falso', categoria: 'Ninguna' });
        }).toThrow();
    });
});