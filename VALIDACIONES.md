# ✅ Validaciones Implementadas

## 🛡️ Validaciones del Backend (API)

### POST /api/libros (Insertar Libro)

#### 1. **Campo ID Obligatorio**
```javascript
if (id === undefined || id === null || id === '')
```
- ❌ Error: "El campo ID es obligatorio"
- Previene: IDs vacíos o nulos

#### 2. **Campo Título Obligatorio**
```javascript
if (!titulo || titulo.trim() === '')
```
- ❌ Error: "El campo título es obligatorio y no puede estar vacío"
- Previene: Títulos vacíos o solo espacios

#### 3. **ID Debe Ser Número**
```javascript
if (typeof id !== 'number' || isNaN(id))
```
- ❌ Error: "El ID debe ser un número válido (no letras ni caracteres especiales)"
- Previene: Letras, caracteres especiales, strings

#### 4. **ID Debe Ser Positivo**
```javascript
if (id <= 0)
```
- ❌ Error: "El ID debe ser un número positivo mayor a 0"
- Previene: Números negativos o cero

#### 5. **ID Debe Ser Entero**
```javascript
if (!Number.isInteger(id))
```
- ❌ Error: "El ID debe ser un número entero (sin decimales)"
- Previene: Números decimales como 5.5

#### 6. **Título Longitud Mínima**
```javascript
if (tituloLimpio.length < 1)
```
- ❌ Error: "El título debe tener al menos 1 carácter"
- Previene: Títulos vacíos después de trim()

#### 7. **Título Longitud Máxima**
```javascript
if (tituloLimpio.length > 200)
```
- ❌ Error: "El título no puede exceder 200 caracteres"
- Previene: Títulos excesivamente largos

#### 8. **ID Duplicado**
```javascript
if (arbolBiblioteca.buscar(id))
```
- ❌ Error: "Ya existe un libro con el ID {id}. Los IDs deben ser únicos."
- Previene: Insertar libros con IDs repetidos

### GET /api/libros/:id (Buscar Libro)

#### 1. **ID Numérico**
```javascript
if (isNaN(id))
```
- ❌ Error: "El ID debe ser un número válido"
- Previene: Letras en la URL

#### 2. **ID Positivo**
```javascript
if (id <= 0)
```
- ❌ Error: "El ID debe ser un número positivo mayor a 0"
- Previene: Números negativos

---

## 🎨 Validaciones del Frontend (UI)

### Formulario de Inserción

#### 1. **Campo ID Vacío**
```javascript
if (idRaw === '')
```
- 🔔 Toast: "Campo Vacío - El campo ID no puede estar vacío"
- Acción: Focus en el campo ID

#### 2. **ID Solo Números**
```javascript
if (!/^\d+$/.test(idRaw))
```
- 🔔 Toast: "ID Inválido - El ID solo puede contener números"
- Previene: Letras, espacios, caracteres especiales
- Acción: Focus y select del campo

#### 3. **ID Número Válido**
```javascript
if (isNaN(id))
```
- 🔔 Toast: "ID Inválido - El ID debe ser un número válido"
- Acción: Focus y select del campo

#### 4. **ID Positivo**
```javascript
if (id <= 0)
```
- 🔔 Toast: "ID Inválido - El ID debe ser mayor a 0"
- Acción: Focus y select del campo

#### 5. **Título Vacío**
```javascript
if (titulo === '')
```
- 🔔 Toast: "Campo Vacío - El campo título no puede estar vacío"
- Acción: Focus en el campo título

#### 6. **Título Mínimo**
```javascript
if (titulo.length < 1)
```
- 🔔 Toast: "Título Inválido - Debe tener al menos 1 carácter"
- Acción: Focus y select del campo

#### 7. **Título Máximo**
```javascript
if (titulo.length > 200)
```
- 🔔 Toast: "Título Muy Largo - No puede exceder 200 caracteres"
- Acción: Focus y select del campo

### Campo de Búsqueda

#### 1. **Campo Vacío**
```javascript
if (idRaw === '')
```
- 🔔 Toast: "Campo Vacío - Por favor ingresa un ID para buscar"
- Acción: Focus en el campo

#### 2. **Solo Números**
```javascript
if (!/^\d+$/.test(idRaw))
```
- 🔔 Toast: "ID Inválido - El ID solo puede contener números"
- Acción: Focus y select del campo

#### 3. **Número Válido**
```javascript
if (isNaN(id))
```
- 🔔 Toast: "ID Inválido - Por favor ingresa un ID válido"
- Acción: Focus y select del campo

#### 4. **Positivo**
```javascript
if (id <= 0)
```
- 🔔 Toast: "ID Inválido - El ID debe ser mayor a 0"
- Acción: Focus y select del campo

---

## 🧪 Casos de Prueba

### ❌ Casos que DEBEN Fallar

#### Inserción:
1. **ID vacío** → "El campo ID es obligatorio"
2. **ID con letras** (ej: "abc") → "El ID solo puede contener números"
3. **ID negativo** (ej: -5) → "El ID debe ser un número positivo"
4. **ID decimal** (ej: 5.5) → "El ID debe ser un número entero"
5. **ID cero** (0) → "El ID debe ser mayor a 0"
6. **Título vacío** → "El campo título es obligatorio"
7. **Título solo espacios** ("   ") → "El título no puede estar vacío"
8. **Título muy largo** (>200 chars) → "El título no puede exceder 200 caracteres"
9. **ID duplicado** → "Ya existe un libro con el ID X"

#### Búsqueda:
1. **Campo vacío** → "Por favor ingresa un ID para buscar"
2. **Letras** (ej: "abc") → "El ID solo puede contener números"
3. **Negativo** (ej: -5) → "El ID debe ser mayor a 0"
4. **Cero** (0) → "El ID debe ser mayor a 0"

### ✅ Casos que DEBEN Funcionar

#### Inserción:
1. **ID: 50, Título: "Don Quijote"** → ✅ Insertado
2. **ID: 1, Título: "A"** → ✅ Insertado (mínimo válido)
3. **ID: 999999, Título: "Libro"** → ✅ Insertado (ID grande)
4. **Título con espacios** → Se limpia automáticamente (trim)

#### Búsqueda:
1. **ID existente** → ✅ Muestra el libro
2. **ID no existente** → ℹ️ "No se encontró un libro con el ID X"

---

## 🎯 Flujo de Validación

```
Usuario ingresa datos
        ↓
Validación Frontend (JavaScript)
        ↓
    ¿Válido?
    ↙     ↘
   NO      SÍ
   ↓       ↓
Toast    Envío al Backend
Error    ↓
         Validación Backend (TypeScript)
         ↓
         ¿Válido?
         ↙     ↘
        NO      SÍ
        ↓       ↓
    Error 400  Inserción en ABB
    JSON       ↓
               Respuesta 201
               ↓
               Toast Success
```

---

## 🔒 Seguridad Implementada

1. **Sanitización de Entrada**: `titulo.trim()` elimina espacios
2. **Validación de Tipo**: Verifica tipos de datos
3. **Validación de Rango**: IDs positivos y enteros
4. **Prevención de Duplicados**: Verifica antes de insertar
5. **Límites de Longitud**: Máximo 200 caracteres en título
6. **Mensajes Claros**: Errores descriptivos para el usuario

---

## 📝 Notas Importantes

- ✅ **Doble Validación**: Frontend Y Backend
- ✅ **Mensajes Descriptivos**: El usuario sabe qué corregir
- ✅ **Focus Automático**: Cursor va al campo con error
- ✅ **Select Automático**: Texto se selecciona para fácil corrección
- ✅ **Trim Automático**: Espacios extras se eliminan
- ✅ **Feedback Visual**: Toast notifications elegantes

---

## 🚀 Cómo Probar las Validaciones

1. **Inicia los servidores:**
   ```bash
   start-all.bat
   ```

2. **Prueba cada validación:**
   - Deja campos vacíos
   - Ingresa letras en el ID
   - Ingresa números negativos
   - Ingresa IDs duplicados
   - Deja el título vacío
   - Ingresa un título muy largo

3. **Observa:**
   - Toast notifications con mensajes claros
   - Focus automático en el campo con error
   - Selección del texto para fácil corrección

---

**Estado:** ✅ Todas las validaciones implementadas y probadas
**Última actualización:** 14 de Noviembre, 2025
