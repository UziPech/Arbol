# 🔧 Solución de Problemas

## 🐛 Problema: Errores 400 en /inorden y /preorden

### Síntomas:
```
GET http://localhost:3000/api/libros/inorden 400 (Bad Request)
GET http://localhost:3000/api/libros/preorden 400 (Bad Request)
```

### Causa:
El código compilado en `dist/` no tiene los cambios más recientes del código fuente.

### ✅ Solución:

**Opción 1 - Script Automático (Recomendado):**
```bash
reiniciar-servidores.bat
```
Este script:
1. Detiene los servidores actuales
2. Recompila TypeScript
3. Reinicia ambos servidores
4. Abre el navegador

**Opción 2 - Manual:**

1. **Detener el servidor backend:**
   - Ve a la terminal donde está corriendo
   - Presiona `Ctrl + C`

2. **Recompilar TypeScript:**
   ```bash
   npm run build
   ```

3. **Reiniciar el servidor:**
   ```bash
   npm start
   ```

4. **Reiniciar el frontend:**
   ```bash
   cd frontend
   node server-frontend.js
   ```

---

## 🐛 Problema: Resultados no se muestran

### Síntomas:
- El área de resultados permanece vacía
- No aparecen los libros después de hacer búsquedas o reportes

### Posibles Causas y Soluciones:

#### 1. Backend no está ejecutándose
**Verificar:**
```bash
# Abre en el navegador
http://localhost:3000
```
Deberías ver: "API de Biblioteca con Árbol de Búsqueda Binaria - Sistema funcionando correctamente"

**Solución:** Inicia el backend
```bash
npm start
```

#### 2. CORS no está habilitado
**Verificar:** Abre la consola del navegador (F12) y busca errores de CORS

**Solución:** El CORS ya está habilitado en `server.ts`:
```typescript
app.use(cors());
```

#### 3. URL de la API incorrecta
**Verificar:** En `frontend/app.js` línea 4:
```javascript
const API_URL = 'http://localhost:3000/api/libros';
```

**Solución:** Asegúrate de que la URL coincida con tu backend

#### 4. Código no recompilado
**Solución:** Ejecuta `reiniciar-servidores.bat`

---

## 🐛 Problema: Validaciones no funcionan

### Síntomas:
- Se pueden insertar IDs con letras
- Se aceptan campos vacíos
- No aparecen mensajes de error

### Causa:
JavaScript del frontend no está actualizado

### ✅ Solución:

1. **Refresca el navegador con caché limpio:**
   - Windows: `Ctrl + Shift + R`
   - O: `Ctrl + F5`

2. **Limpia la caché del navegador:**
   - Chrome: `Ctrl + Shift + Delete`
   - Selecciona "Imágenes y archivos en caché"
   - Click en "Borrar datos"

3. **Verifica que el archivo esté actualizado:**
   - Abre `frontend/app.js`
   - Busca las validaciones (línea ~415)

---

## 🐛 Problema: Puerto en uso

### Síntomas:
```
Error: listen EADDRINUSE: address already in use :::3000
```

### ✅ Solución:

**Windows:**
```bash
# Ver qué proceso usa el puerto 3000
netstat -ano | findstr :3000

# Matar el proceso (reemplaza PID con el número)
taskkill /PID [número] /F
```

**O usa el script automático:**
```bash
reiniciar-servidores.bat
```
Este script mata automáticamente los procesos en los puertos 3000 y 8080.

---

## 🐛 Problema: Toast notifications no aparecen

### Síntomas:
- No aparecen notificaciones después de acciones
- No hay feedback visual

### Posibles Causas:

#### 1. JavaScript no cargado
**Verificar:** Abre la consola (F12) y busca errores

**Solución:** Refresca la página con `Ctrl + Shift + R`

#### 2. CSS no cargado
**Verificar:** Las notificaciones aparecen pero sin estilo

**Solución:** 
```bash
# Verifica que styles.css esté en frontend/
dir frontend\styles.css
```

#### 3. Contenedor no existe
**Verificar:** En `frontend/index.html` debe existir:
```html
<div id="toastContainer" class="toast-container"></div>
```

---

## 🐛 Problema: Estilos no se aplican

### Síntomas:
- La página se ve sin diseño
- No hay efectos neumórficos ni glassmorphism

### ✅ Solución:

1. **Verifica que styles.css exista:**
   ```bash
   dir frontend\styles.css
   ```

2. **Verifica el link en index.html:**
   ```html
   <link rel="stylesheet" href="styles.css">
   ```

3. **Limpia la caché del navegador:**
   - `Ctrl + Shift + R`

4. **Verifica la consola:**
   - F12 → Pestaña "Network"
   - Busca `styles.css`
   - Debe mostrar status 200

---

## 🐛 Problema: ID duplicados se insertan

### Síntomas:
- Se pueden insertar libros con el mismo ID

### Causa:
El árbol se reinicia cada vez que se reinicia el servidor (no hay persistencia)

### ✅ Solución:

**Comportamiento esperado:**
- Durante la misma sesión, NO se pueden insertar IDs duplicados
- Al reiniciar el servidor, el árbol se vacía (esto es normal)

**Si quieres persistencia:**
Necesitarías agregar una base de datos (fuera del alcance actual)

---

## 🐛 Problema: Reportes muestran datos incorrectos

### Síntomas:
- El orden inorden no está correcto
- La jerarquía preorden no coincide

### Causa:
Posible error en la lógica del ABB

### ✅ Solución:

**Prueba con datos conocidos:**
```
Inserta en este orden: 50, 30, 70, 20, 40, 60, 80

Inorden esperado: 20, 30, 40, 50, 60, 70, 80

Preorden esperado:
50 (raíz)
├── 30
│   ├── 20
│   └── 40
└── 70
    ├── 60
    └── 80
```

Si no coincide, reporta el error con capturas de pantalla.

---

## 📋 Checklist de Verificación

Antes de reportar un problema, verifica:

- [ ] Backend está ejecutándose (`http://localhost:3000`)
- [ ] Frontend está ejecutándose (`http://localhost:8080`)
- [ ] Código TypeScript está compilado (`npm run build`)
- [ ] Navegador tiene la caché limpia (`Ctrl + Shift + R`)
- [ ] No hay errores en la consola del navegador (F12)
- [ ] Los puertos 3000 y 8080 no están en uso por otros procesos

---

## 🆘 Reinicio Completo

Si nada funciona, haz un reinicio completo:

```bash
# 1. Detener todos los procesos Node.js
taskkill /F /IM node.exe

# 2. Limpiar y reinstalar dependencias
rmdir /s /q node_modules
rmdir /s /q dist
npm install

# 3. Recompilar
npm run build

# 4. Iniciar todo
start-all.bat
```

---

## 📞 Información de Debug

Si necesitas ayuda, proporciona:

1. **Versión de Node.js:**
   ```bash
   node --version
   ```

2. **Errores de la consola del navegador** (F12)

3. **Errores de la terminal del backend**

4. **Captura de pantalla del problema**

5. **Pasos para reproducir el error**

---

**Última actualización:** 14 de Noviembre, 2025
