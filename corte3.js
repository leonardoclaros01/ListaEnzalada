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
  
      if (this.cabeza.dato === dato) {
        this.cabeza = this.cabeza.siguiente;
        return;
      }
  
      let actual = this.cabeza;
  
      while (actual.siguiente && actual.siguiente.dato !== dato) {
        actual = actual.siguiente;
      }
  
      if (actual.siguiente) {
        actual.siguiente = actual.siguiente.siguiente;
      }
    }
}

const pintores = new ListaEnlazada();

pintores.agregar("Leonardo da Vinci");
pintores.agregar("Vincent van Gogh");
pintores.agregar("Pablo Picasso");
pintores.agregar("Frida Kahlo");
pintores.agregar("Miguel Angel");
pintores.agregar("Fernando Botero");
pintores.agregar("Francisco Antonio Cano");


console.log("Lista de Pintores: ")
pintores.mostrar();



//modificar
pintores.modificar("Frida Kahlo","Rembrandt");
pintores.modificar("Francisco Antonio Cano","Caravaggio");
pintores.modificar("Fernando Botero","El bosco");


console.log("lista modificada: ");
pintores.mostrar();


//eliminar
pintores.eliminar ("Pablo Picasso");


console.log("lista modificada 2:");
pintores.mostrar();

