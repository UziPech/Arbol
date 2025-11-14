import { Nodo } from './Nodo';

/**
 * Clase ABB - Árbol de Búsqueda Binaria para indexar libros
 */
export class ABB {
  raiz: Nodo | null;

  constructor() {
    this.raiz = null;
  }

  /**
   * Inserta un nuevo libro en el árbol (Recursivo)
   * @param id - ID único del libro (clave)
   * @param titulo - Título del libro
   */
  insertar(id: number, titulo: string): void {
    const nuevoNodo = new Nodo(id, titulo);
    
    if (this.raiz === null) {
      this.raiz = nuevoNodo;
    } else {
      this.insertarRecursivo(this.raiz, nuevoNodo);
    }
  }

  /**
   * Método auxiliar recursivo para insertar un nodo
   */
  private insertarRecursivo(nodoActual: Nodo, nuevoNodo: Nodo): void {
    if (nuevoNodo.id < nodoActual.id) {
      // Insertar a la izquierda
      if (nodoActual.izquierda === null) {
        nodoActual.izquierda = nuevoNodo;
      } else {
        this.insertarRecursivo(nodoActual.izquierda, nuevoNodo);
      }
    } else if (nuevoNodo.id > nodoActual.id) {
      // Insertar a la derecha
      if (nodoActual.derecha === null) {
        nodoActual.derecha = nuevoNodo;
      } else {
        this.insertarRecursivo(nodoActual.derecha, nuevoNodo);
      }
    }
    // Si el ID ya existe, no se inserta (evita duplicados)
  }

  /**
   * Busca un libro por su ID (Iterativo)
   * @param id - ID del libro a buscar
   * @returns El nodo encontrado o null si no existe
   */
  buscar(id: number): Nodo | null {
    let nodoActual = this.raiz;

    while (nodoActual !== null) {
      if (id === nodoActual.id) {
        return nodoActual;
      } else if (id < nodoActual.id) {
        nodoActual = nodoActual.izquierda;
      } else {
        nodoActual = nodoActual.derecha;
      }
    }

    return null;
  }

  /**
   * Recorrido Inorden (Izquierda -> Raíz -> Derecha)
   * Devuelve los libros ordenados por ID de menor a mayor
   * @returns Array de objetos con id y titulo
   */
  recorridoInorden(): Array<{ id: number; titulo: string }> {
    const resultado: Array<{ id: number; titulo: string }> = [];
    this.inordenRecursivo(this.raiz, resultado);
    return resultado;
  }

  /**
   * Método auxiliar recursivo para recorrido inorden
   */
  private inordenRecursivo(
    nodo: Nodo | null,
    resultado: Array<{ id: number; titulo: string }>
  ): void {
    if (nodo !== null) {
      this.inordenRecursivo(nodo.izquierda, resultado);
      resultado.push({ id: nodo.id, titulo: nodo.titulo });
      this.inordenRecursivo(nodo.derecha, resultado);
    }
  }

  /**
   * Recorrido Preorden (Raíz -> Izquierda -> Derecha)
   * Devuelve los libros en orden jerárquico
   * @returns Array de objetos con id, titulo y nivel (para indentación)
   */
  recorridoPreorden(): Array<{ id: number; titulo: string; nivel: number }> {
    const resultado: Array<{ id: number; titulo: string; nivel: number }> = [];
    this.preordenRecursivo(this.raiz, resultado, 0);
    return resultado;
  }

  /**
   * Método auxiliar recursivo para recorrido preorden
   */
  private preordenRecursivo(
    nodo: Nodo | null,
    resultado: Array<{ id: number; titulo: string; nivel: number }>,
    nivel: number
  ): void {
    if (nodo !== null) {
      resultado.push({ id: nodo.id, titulo: nodo.titulo, nivel });
      this.preordenRecursivo(nodo.izquierda, resultado, nivel + 1);
      this.preordenRecursivo(nodo.derecha, resultado, nivel + 1);
    }
  }
}
