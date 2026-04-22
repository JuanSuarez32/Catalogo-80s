// Datos generados manualmente (Semilla)
const DATOS_INICIALES = [
    { cat: "Música Pop", items: ["Michael Jackson", "Madonna", "Prince", "Cyndi Lauper", "George Michael"] },
    { cat: "Películas", items: ["Back to the Future", "The Goonies", "E.T.", "Ghostbusters", "The Breakfast Club"] },
    { cat: "Videojuegos", items: ["Pac-Man", "Super Mario Bros", "Tetris", "Donkey Kong", "The Legend of Zelda"] },
    { cat: "Series de TV", items: ["Alf", "Knight Rider", "MacGyver", "Miami Vice", "The A-Team"] },
    { cat: "Dibujos Animados", items: ["He-Man", "ThunderCats", "Transformers", "She-Ra", "DuckTales"] }
];

class CatalogoManager {
    constructor() {
        const catGuardadas = JSON.parse(localStorage.getItem('categorias'));
        const elemGuardados = JSON.parse(localStorage.getItem('elementos'));

        // Si no hay NADA en localStorage, cargamos los datos fijos manualmente
        if (!catGuardadas) {
            this.categorias = [];
            this.elementos = [];
            this.cargarDatosManuales();
        } else {
            this.categorias = catGuardadas;
            this.elementos = elemGuardados;
        }
    }

    cargarDatosManuales() {
        DATOS_INICIALES.forEach((grupo, indice) => {
            // Creamos un ID fijo basado en el índice para que sea predecible
            const catId = `cat-${indice}`;
            this.categorias.push({ id: catId, nombre: grupo.cat });

            grupo.items.forEach((nombreItem, subIndice) => {
                this.elementos.push({
                    id: `item-${indice}-${subIndice}`,
                    nombre: nombreItem,
                    categoriaId: catId
                });
            });
        });
        this.guardar();
    }

    // --- Métodos de gestión ---
    agregarCategoria(nombre) {
        const nuevaCat = { id: 'cat-' + Date.now(), nombre };
        this.categorias.push(nuevaCat);
        this.guardar();
        return nuevaCat;
    }

    agregarElemento(nombre, categoriaId) {
        const nuevoElem = { id: 'item-' + Date.now(), nombre, categoriaId };
        this.elementos.push(nuevoElem);
        this.guardar();
        return nuevoElem;
    }

    eliminarCategoria(id) {
        this.categorias = this.categorias.filter(c => c.id !== id);
        this.elementos = this.elementos.filter(e => e.categoriaId !== id);
        this.guardar();
    }

    eliminarElemento(id) {
        this.elementos = this.elementos.filter(e => e.id !== id);
        this.guardar();
    }

    guardar() {
        localStorage.setItem('categorias', JSON.stringify(this.categorias));
        localStorage.setItem('elementos', JSON.stringify(this.elementos));
    }
}

if (typeof module !== 'undefined') {
    module.exports = { CatalogoManager };
}