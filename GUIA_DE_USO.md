# 📖 Guía de Uso - Sistema de Indexación de Libros

## 🎯 Cómo Probar la Aplicación

### 1. Insertar Libros

Prueba insertando estos libros en orden para ver cómo se construye el árbol:

```
ID: 50  | Título: Don Quijote de la Mancha
ID: 30  | Título: El Principito
ID: 70  | Título: Cien Años de Soledad
ID: 20  | Título: 1984
ID: 40  | Título: Rayuela
ID: 60  | Título: La Odisea
ID: 80  | Título: El Alquimista
```

### 2. Estructura del Árbol Resultante

```
                50 (Don Quijote)
               /                \
         30 (El Principito)    70 (Cien Años)
        /        \             /            \
   20 (1984)  40 (Rayuela) 60 (Odisea)  80 (Alquimista)
```

### 3. Probar Búsqueda

- Busca el ID `40` → Debería encontrar "Rayuela"
- Busca el ID `99` → No debería encontrar nada (404)

### 4. Recorrido Inorden (Ordenado)

Al hacer clic en "Listado Ordenado (Inorden)", verás:
```
1. ID: 20 - 1984
2. ID: 30 - El Principito
3. ID: 40 - Rayuela
4. ID: 50 - Don Quijote de la Mancha
5. ID: 60 - La Odisea
6. ID: 70 - Cien Años de Soledad
7. ID: 80 - El Alquimista
```

### 5. Recorrido Preorden (Jerarquía)

Al hacer clic en "Listado Jerárquico (Preorden)", verás la estructura con indentación:
```
🔴 Nivel 0 - ID: 50 - Don Quijote de la Mancha
  🟡 Nivel 1 - ID: 30 - El Principito
    🟢 Nivel 2 - ID: 20 - 1984
    🟢 Nivel 2 - ID: 40 - Rayuela
  🟡 Nivel 1 - ID: 70 - Cien Años de Soledad
    🟢 Nivel 2 - ID: 60 - La Odisea
    🟢 Nivel 2 - ID: 80 - El Alquimista
```

## 🧪 Casos de Prueba Adicionales

### Caso 1: Árbol Desbalanceado (Izquierda)
Inserta en orden descendente:
```
50, 40, 30, 20, 10
```
Resultado: Árbol solo con hijos izquierdos

### Caso 2: Árbol Desbalanceado (Derecha)
Inserta en orden ascendente:
```
10, 20, 30, 40, 50
```
Resultado: Árbol solo con hijos derechos

### Caso 3: Árbol Balanceado
Inserta en este orden:
```
50, 25, 75, 12, 37, 62, 87
```
Resultado: Árbol bien balanceado

## 🔍 Validaciones Implementadas

- ✅ No se pueden insertar IDs duplicados
- ✅ Los IDs deben ser números positivos
- ✅ Todos los campos son obligatorios
- ✅ Búsqueda retorna 404 si no existe el libro

## 📊 Complejidad de los Algoritmos

| Operación | Mejor Caso | Caso Promedio | Peor Caso |
|-----------|------------|---------------|-----------|
| Insertar  | O(log n)   | O(log n)      | O(n)      |
| Buscar    | O(log n)   | O(log n)      | O(n)      |
| Inorden   | O(n)       | O(n)          | O(n)      |
| Preorden  | O(n)       | O(n)          | O(n)      |

## 💡 Conceptos Clave

### Árbol de Búsqueda Binaria (ABB)
- Cada nodo tiene como máximo 2 hijos
- Hijo izquierdo < Padre < Hijo derecho
- Permite búsquedas eficientes

### Recorrido Inorden
- Orden: Izquierda → Raíz → Derecha
- Resultado: Elementos ordenados

### Recorrido Preorden
- Orden: Raíz → Izquierda → Derecha
- Resultado: Jerarquía del árbol

## 🎓 Ejercicios Propuestos

1. **Ejercicio 1:** Inserta 10 libros y observa el recorrido inorden
2. **Ejercicio 2:** Crea un árbol desbalanceado y compara con uno balanceado
3. **Ejercicio 3:** Busca libros existentes y no existentes
4. **Ejercicio 4:** Analiza la jerarquía del árbol con el recorrido preorden

---

¡Disfruta explorando los Árboles de Búsqueda Binaria! 🌳
