# 🚀 Instrucciones de Ejecución

## ⚠️ Problema Resuelto

Se corrigió el orden de las rutas en el servidor para evitar conflictos entre rutas específicas (`/inorden`, `/preorden`) y rutas con parámetros (`/:id`).

## 📋 Pasos para Ejecutar el Sistema

### Opción 1: Script Automático (Recomendado)

Simplemente ejecuta el archivo batch:

```bash
start-all.bat
```

Esto iniciará:
1. ✅ Backend en `http://localhost:3000`
2. ✅ Frontend en `http://localhost:8080`
3. ✅ Abrirá automáticamente el navegador

### Opción 2: Manual (Dos Terminales)

#### Terminal 1 - Backend:
```bash
# Desde la raíz del proyecto
npm start
```

#### Terminal 2 - Frontend:
```bash
# Desde la carpeta frontend
cd frontend
node server-frontend.js
```

Luego abre: `http://localhost:8080`

## 🔧 Si el Backend Ya Está Ejecutándose

Si ya tienes el backend corriendo desde antes, necesitas **reiniciarlo** para que tome los cambios:

1. **Detener el servidor actual:**
   - Ve a la terminal donde está corriendo
   - Presiona `Ctrl + C`

2. **Recompilar TypeScript:**
   ```bash
   npm run build
   ```

3. **Iniciar nuevamente:**
   ```bash
   npm start
   ```

## ✅ Verificación

Una vez que ambos servidores estén ejecutándose, verifica:

### Backend (Puerto 3000)
Abre en el navegador: `http://localhost:3000`

Deberías ver:
```
API de Biblioteca con Árbol de Búsqueda Binaria - Sistema funcionando correctamente
```

### Frontend (Puerto 8080)
Abre en el navegador: `http://localhost:8080`

Deberías ver la interfaz con diseño neumórfico y glassmorphism.

## 🧪 Prueba Rápida

1. **Insertar un libro:**
   - ID: 50
   - Título: Don Quijote

2. **Insertar más libros:**
   - ID: 30, Título: El Principito
   - ID: 70, Título: Cien Años de Soledad

3. **Buscar un libro:**
   - Busca el ID: 50

4. **Ver reportes:**
   - Click en "Listado Ordenado" → Verás: 30, 50, 70
   - Click en "Jerarquía del Árbol" → Verás la estructura con indentación

## 🐛 Solución de Problemas

### Error de CORS
Si ves errores de CORS en la consola:
- ✅ Ya está solucionado en el código
- Asegúrate de reiniciar el backend

### Error 404 en las rutas
Si ves errores 404 para `/inorden` o `/preorden`:
- ✅ Ya está solucionado (rutas reordenadas)
- Reinicia el backend con los pasos anteriores

### Puerto en uso
Si dice que el puerto está en uso:

**Windows:**
```bash
# Ver qué proceso usa el puerto 3000
netstat -ano | findstr :3000

# Matar el proceso (reemplaza PID con el número que aparece)
taskkill /PID [número] /F
```

**Luego reinicia el servidor**

## 📁 Estructura del Proyecto

```
Arbol-biblio/
├── src/                    # Backend (TypeScript)
│   ├── Nodo.ts            # Clase Nodo
│   ├── ABB.ts             # Árbol de Búsqueda Binaria
│   └── server.ts          # Servidor Express (CORREGIDO)
├── dist/                   # Código compilado
├── frontend/               # Frontend separado
│   ├── index.html         # UI con neumorphism
│   ├── styles.css         # Estilos avanzados
│   ├── app.js             # Consume la API
│   └── server-frontend.js # Servidor del frontend
├── package.json
├── start-all.bat          # Script para iniciar todo
└── INSTRUCCIONES.md       # Este archivo
```

## 🎨 Características del Frontend

- ✨ **Neumorphism**: Sombras suaves y efecto 3D
- 🔮 **Glassmorphism**: Efecto de vidrio esmerilado
- 🌈 **Fondo animado**: Gradientes flotantes
- 🔔 **Toast notifications**: Notificaciones elegantes
- 📱 **Responsive**: Funciona en móvil y desktop

## 📡 Endpoints de la API

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/api/libros` | Insertar libro |
| GET | `/api/libros/inorden` | Listado ordenado |
| GET | `/api/libros/preorden` | Jerarquía del árbol |
| GET | `/api/libros/:id` | Buscar por ID |

## 💡 Notas Importantes

1. **Orden de las rutas**: Las rutas específicas (`/inorden`, `/preorden`) DEBEN estar antes de las rutas con parámetros (`/:id`) en Express.

2. **CORS habilitado**: El backend permite peticiones desde cualquier origen para desarrollo.

3. **Separación de concerns**: El frontend está completamente separado del backend y solo consume la API REST.

---

¿Necesitas ayuda? Revisa la consola del navegador (F12) para ver errores detallados.
