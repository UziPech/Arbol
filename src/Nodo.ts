/**
 * Clase Nodo - Representa un nodo del Árbol de Búsqueda Binaria
 */
export class Nodo {
  id: number;
  titulo: string;
  izquierda: Nodo | null;
  derecha: Nodo | null;

  constructor(id: number, titulo: string) {
    this.id = id;
    this.titulo = titulo;
    this.izquierda = null;
    this.derecha = null;
  }
}
