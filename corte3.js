class Nodo{

    constructor(dato){
        this.dato = dato;
        this.siguiente = null;
    }
}

class ListaEnlazada {
    constructor(){
        this.cabeza = null;
    }

    agregar(dato){
        const nuevoNodo = new Nodo(dato);

        if (!this.cabeza){
            this.cabeza = nuevoNodo;
        } else {
            let actual = this.cabeza;
            while (actual.siguiente){
                actual = actual.siguiente;
            }
            actual.siguiente = nuevoNodo;
        }

    }
    mostrar(){
        let actual = this.cabeza;
        while(actual){
            console.log(actual.dato);
            actual = actual.siguiente;
        }
    }
    modificar(viejo, nuevo){
        let actual = this.cabeza;

        while(actual){
            if(actual.dato == viejo){
                actual.dato = nuevo;
                return;
            }
            actual = actual.siguiente;
        }
    
    }
    eliminar(dato) {
        if (!this.cabeza) return;
        if (this.cabeza.dato == dato) {
            this.cabeza = this.cabeza.siguiente;
            return;
        }
        let actual = this.cabeza;
        while (actual,siguiente && actual.siguiente.dato !== dato) {
            actual = actual.siguiente;
        }
        if (actual.siguiente) {
            actual.siguiente = actual,siguiente.siguiente;
        }

    }
}

const paises = new ListaEnlazada();

paises.agregar("Colombia");
paises.agregar("Mexico");
paises.agregar("Peru");

paises.mostrar();



//modificar
paises.modificar("Mexico","USA");

//mostrar
console.log("lista original:");
paises.mostrar();


//eliminar
paises.eliminar ("Colombia","Peru");

//mostrar
console.log("lista modificada:");
paises.mostrar();
