# 📚 Sistema de Indexación de Libros - Árbol de Búsqueda Binaria

Aplicación web completa para simular un sistema de indexación de libros para una biblioteca utilizando la estructura de datos **Árbol de Búsqueda Binaria (ABB)**.

## 🎯 Características

- **Backend en TypeScript/Node.js** con Express
- **Estructura de datos ABB** implementada desde cero
- **API REST** completa para gestionar libros
- **Frontend moderno** con diseño **Neumorphism** y **Glassmorphism**
- **Validaciones exhaustivas** en frontend y backend
- **Toast notifications** elegantes
- **Interfaz intuitiva** con diseño responsive

## 🏗️ Estructura del Proyecto

```
Arbol-biblio/
├── src/
│   ├── Nodo.ts          # Clase Nodo del árbol
│   ├── ABB.ts           # Clase Árbol de Búsqueda Binaria
│   └── server.ts        # Servidor Express con API REST
├── public/
│   ├── index.html       # Interfaz de usuario
│   ├── app.js           # Lógica del frontend
│   └── styles.css       # Estilos de la aplicación
├── package.json
├── tsconfig.json
└── README.md
```

## 🚀 Instalación y Ejecución

### Prerrequisitos

- Node.js (versión 14 o superior)
- npm (incluido con Node.js)

### Pasos para ejecutar

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Opción 1 - Script Automático (Recomendado):**
   ```bash
   start-all.bat
   ```
   Esto iniciará automáticamente:
   - Backend en `http://localhost:3000`
   - Frontend en `http://localhost:8080`
   - Abrirá el navegador

3. **Opción 2 - Manual (2 terminales):**
   
   Terminal 1 (Backend):
   ```bash
   npm run build
   npm start
   ```
   
   Terminal 2 (Frontend):
   ```bash
   cd frontend
   node server-frontend.js
   ```

4. **Abrir en el navegador:**
   ```
   http://localhost:8080
   ```

### 🔄 Reiniciar Servidores

Si hiciste cambios en el código:
```bash
reiniciar-servidores.bat
```

## 📡 API REST Endpoints

### 1. Insertar un libro
- **Método:** `POST`
- **URL:** `/api/libros`
- **Body:**
  ```json
  {
    "id": 100,
    "titulo": "Cien Años de Soledad"
  }
  ```
- **Respuesta:** `201 Created`

### 2. Buscar un libro por ID
- **Método:** `GET`
- **URL:** `/api/libros/:id`
- **Respuesta:** `200 OK` o `404 Not Found`

### 3. Listado ordenado (Inorden)
- **Método:** `GET`
- **URL:** `/api/libros/inorden`
- **Descripción:** Devuelve todos los libros ordenados por ID (menor a mayor)

### 4. Listado jerárquico (Preorden)
- **Método:** `GET`
- **URL:** `/api/libros/preorden`
- **Descripción:** Devuelve la estructura jerárquica del árbol

## 🌳 Métodos del Árbol de Búsqueda Binaria

### Insertar (Recursivo)
Inserta un nuevo nodo respetando la propiedad del ABB:
- Valores menores van a la izquierda
- Valores mayores van a la derecha

### Buscar (Iterativo)
Busca un nodo por su ID de forma eficiente.

### Recorrido Inorden
Recorre el árbol en orden: **Izquierda → Raíz → Derecha**
- Resultado: Libros ordenados por ID

### Recorrido Preorden
Recorre el árbol en orden: **Raíz → Izquierda → Derecha**
- Resultado: Jerarquía del árbol con niveles

## 🎨 Funcionalidades de la Interfaz

1. **Insertar Libro:** Formulario para agregar nuevos libros al árbol
2. **Buscar Libro:** Campo de búsqueda por ID
3. **Reportes:**
   - Listado ordenado (Inorden)
   - Listado jerárquico con indentación visual (Preorden)
4. **Toast Notifications:** Sistema de notificaciones elegante
5. **Validaciones en Tiempo Real:** Feedback inmediato al usuario

## ✅ Validaciones Implementadas

### Frontend (JavaScript)
- ❌ Campos vacíos
- ❌ IDs con letras o caracteres especiales
- ❌ IDs negativos o cero
- ❌ Títulos vacíos o solo espacios
- ❌ Títulos muy largos (>200 caracteres)

### Backend (TypeScript)
- ❌ Validación de tipos de datos
- ❌ IDs duplicados
- ❌ IDs no enteros (decimales)
- ❌ Campos obligatorios
- ❌ Sanitización de entrada (trim)

Ver documentación completa en: `VALIDACIONES.md`

## 🧪 Ejemplo de Uso

1. Insertar libros con diferentes IDs:
   - ID: 50, Título: "Don Quijote"
   - ID: 30, Título: "El Principito"
   - ID: 70, Título: "Cien Años de Soledad"
   - ID: 20, Título: "1984"
   - ID: 40, Título: "Rayuela"

2. Ver listado ordenado (Inorden):
   - Mostrará: 20, 30, 40, 50, 70

3. Ver listado jerárquico (Preorden):
   - Mostrará la estructura del árbol con indentación

## 📝 Notas Técnicas

- El árbol no permite IDs duplicados
- Los recorridos son implementados de forma recursiva
- La búsqueda es iterativa para optimizar el uso de memoria
- El frontend usa `fetch` API para comunicarse con el backend
- CORS está habilitado para desarrollo

## 🛠️ Tecnologías Utilizadas

- **Backend:** TypeScript, Node.js, Express
- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Estructura de Datos:** Árbol de Búsqueda Binaria

## 📚 Documentación Adicional

- 📖 **INSTRUCCIONES.md** - Guía paso a paso de ejecución
- ✅ **VALIDACIONES.md** - Todas las validaciones implementadas
- 🔧 **SOLUCION_PROBLEMAS.md** - Troubleshooting completo
- 🐛 **SOLUCION_ERROR.md** - Explicación del error 404 corregido
- 📘 **frontend/README.md** - Documentación del frontend
- 🎨 **frontend/ayuda.html** - Guía visual interactiva

## 🛠️ Scripts Útiles

- `start-all.bat` - Inicia backend y frontend automáticamente
- `reiniciar-servidores.bat` - Reinicia ambos servidores con recompilación
- `npm run build` - Compila TypeScript a JavaScript
- `npm start` - Inicia solo el backend
- `npm run dev` - Modo desarrollo con ts-node

## 🎨 Diseño del Frontend

### Neumorphism (Soft UI)
- Sombras suaves que crean efecto 3D
- Botones con efecto de presión
- Inputs con sombra interna

### Glassmorphism (Liquid Glass)
- Efecto de vidrio esmerilado con `backdrop-filter`
- Transparencias elegantes
- Fondo animado con gradientes flotantes

## 🐛 Solución de Problemas

Si encuentras errores:

1. **Ejecuta el script de reinicio:**
   ```bash
   reiniciar-servidores.bat
   ```

2. **Limpia la caché del navegador:**
   - `Ctrl + Shift + R` (Windows)

3. **Consulta la documentación:**
   - `SOLUCION_PROBLEMAS.md`

## 📄 Licencia

ISC

---

Desarrollado como proyecto educativo para demostrar la implementación de Árboles de Búsqueda Binaria con diseño moderno y validaciones exhaustivas.
