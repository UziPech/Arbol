import express, { Request, Response } from 'express';
import cors from 'cors';
import { ABB } from './ABB';

// Crear aplicación Express
const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public')); // Servir archivos estáticos del frontend

// Instancia única del Árbol de Búsqueda Binaria
const arbolBiblioteca = new ABB();

// ============================================
// ENDPOINTS DE LA API REST
// ============================================

/**
 * POST /api/libros - Insertar un nuevo libro
 * Body: { id: number, titulo: string }
 */
app.post('/api/libros', (req: Request, res: Response) => {
  try {
    const { id, titulo } = req.body;

    // Validación 1: Campos requeridos
    if (id === undefined || id === null || id === '') {
      return res.status(400).json({ 
        error: 'El campo ID es obligatorio' 
      });
    }

    if (!titulo || titulo.trim() === '') {
      return res.status(400).json({ 
        error: 'El campo título es obligatorio y no puede estar vacío' 
      });
    }

    // Validación 2: Tipo de dato ID
    if (typeof id !== 'number' || isNaN(id)) {
      return res.status(400).json({ 
        error: 'El ID debe ser un número válido (no letras ni caracteres especiales)' 
      });
    }

    // Validación 3: ID positivo
    if (id <= 0) {
      return res.status(400).json({ 
        error: 'El ID debe ser un número positivo mayor a 0' 
      });
    }

    // Validación 4: ID entero
    if (!Number.isInteger(id)) {
      return res.status(400).json({ 
        error: 'El ID debe ser un número entero (sin decimales)' 
      });
    }

    // Validación 5: Título válido
    const tituloLimpio = titulo.trim();
    if (tituloLimpio.length < 1) {
      return res.status(400).json({ 
        error: 'El título debe tener al menos 1 carácter' 
      });
    }

    if (tituloLimpio.length > 200) {
      return res.status(400).json({ 
        error: 'El título no puede exceder 200 caracteres' 
      });
    }

    // Validación 6: Verificar si el libro ya existe (ID duplicado)
    const libroExistente = arbolBiblioteca.buscar(id);
    if (libroExistente) {
      return res.status(409).json({ 
        error: `Ya existe un libro con el ID ${id}. Los IDs deben ser únicos.` 
      });
    }

    // Insertar el libro con título limpio
    arbolBiblioteca.insertar(id, tituloLimpio);

    res.status(201).json({ 
      mensaje: 'Libro insertado exitosamente',
      libro: { id, titulo: tituloLimpio }
    });
  } catch (error) {
    console.error('Error al insertar libro:', error);
    res.status(500).json({ 
      error: 'Error interno del servidor al insertar el libro' 
    });
  }
});

/**
 * GET /api/libros/inorden - Obtener listado ordenado por ID (Inorden)
 * IMPORTANTE: Esta ruta debe estar ANTES de /:id
 */
app.get('/api/libros/inorden', (req: Request, res: Response) => {
  try {
    const libros = arbolBiblioteca.recorridoInorden();
    res.status(200).json({
      tipo: 'Recorrido Inorden (Ordenado por ID)',
      cantidad: libros.length,
      libros
    });
  } catch (error) {
    res.status(500).json({ 
      error: 'Error al obtener el listado inorden' 
    });
  }
});

/**
 * GET /api/libros/preorden - Obtener listado jerárquico (Preorden)
 * IMPORTANTE: Esta ruta debe estar ANTES de /:id
 */
app.get('/api/libros/preorden', (req: Request, res: Response) => {
  try {
    const libros = arbolBiblioteca.recorridoPreorden();
    res.status(200).json({
      tipo: 'Recorrido Preorden (Jerarquía del Árbol)',
      cantidad: libros.length,
      libros
    });
  } catch (error) {
    res.status(500).json({ 
      error: 'Error al obtener el listado preorden' 
    });
  }
});

/**
 * GET /api/libros/:id - Buscar un libro por ID
 * IMPORTANTE: Esta ruta debe estar DESPUÉS de las rutas específicas
 */
app.get('/api/libros/:id', (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);

    // Validación: ID numérico
    if (isNaN(id)) {
      return res.status(400).json({ 
        error: 'El ID debe ser un número válido (no letras ni caracteres especiales)' 
      });
    }

    // Validación: ID positivo
    if (id <= 0) {
      return res.status(400).json({ 
        error: 'El ID debe ser un número positivo mayor a 0' 
      });
    }

    const libro = arbolBiblioteca.buscar(id);

    if (libro) {
      res.status(200).json({
        id: libro.id,
        titulo: libro.titulo
      });
    } else {
      res.status(404).json({ 
        error: `No se encontró un libro con el ID ${id}` 
      });
    }
  } catch (error) {
    console.error('Error al buscar libro:', error);
    res.status(500).json({ 
      error: 'Error interno del servidor al buscar el libro' 
    });
  }
});

// Ruta raíz
app.get('/', (req: Request, res: Response) => {
  res.send('API de Biblioteca con Árbol de Búsqueda Binaria - Sistema funcionando correctamente');
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
  console.log(`📚 API REST disponible en http://localhost:${PORT}/api/libros`);
});
