# Culinaryrecepi# 🍳 CulinaryRecipes API

Una API RESTful para gestión de recetas culinarias, desarrollada con Node.js, Express y MongoDB.

## 📋 Características

- ✅ Gestión completa de usuarios y recetas
- ✅ Sistema de ingredientes con búsqueda
- ✅ Operaciones CRUD completas
- ✅ Validaciones y manejo de errores
- ✅ Base de datos MongoDB con transacciones
- 
---

## 🛠️ Tecnologías

- **Backend:** Node.js + Express.js
- **Base de datos:** MongoDB (driver nativo)
- **Autenticación:** -
- **Documentación:** Insomnia/Postman

---
## 📹 Video demostrativo

🎥 [Ver demostración en YouTube](https://www.youtube.com/watch?v=ciP2hUap4g4)

---


## 🧑‍💻 Instalación y ejecución

1. Clona el repositorio:
   ```bash
   git clone https://github.com/FabianPertuz/Culinaryrecepi.git
   cd Culinaryrecepi
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Configura las variables de entorno creando un archivo `.env` en la raíz:
   ```env
   MONGO_URI=mongodb://127.0.0.1:27017
   DB_NAME=recetasdb
   PORT=3000
   ```

4. Ejecuta el servidor:
   ```bash
   npm run dev
   ```

   Por defecto estará disponible en:
   ```
   http://localhost:3000
   ```

---

## 🌱 Poblar la base de datos (dataset)

Para insertar datos de ejemplo en la base de datos, ejecuta:

```bash
node dataset.js
```

Esto limpiará las colecciones existentes e insertará:

- 3 usuarios de ejemplo  
- 3 recetas (Arepas, Brownies, Sushi)  
- Ingredientes asociados a cada receta

Ejemplo de una receta con ingredientes:
```json
{
  "_id": "6707058a23d91abcf28f4dad",
  "title": "Arepas rellenas de queso",
  "ingredients": [
    { "id": "1e5e0efb-08fb-4cf1-bba5-12a949c8c828", "name": "Harina de maíz" },
    { "id": "45f1fda5-22a1-4747-b4c9-8f540ebf13b1", "name": "Queso costeño" },
    { "id": "950a8c28-c9a4-4b61-a713-2ab3f31d373f", "name": "Tomate" }
  ]
}
```

---

## 🔗 Rutas principales (API)

### 👨‍🍳 Usuarios
| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/users` | Obtener todos los usuarios |
| `POST` | `/users` | Crear nuevo usuario |

### 🍽️ Recetas
| Método | Ruta | Descripción |
|--------|------|-------------|
| `POST` | `/recipes` | Crear una receta |
| `GET` | `/recipes` | Listar todas las recetas |
| `GET` | `/recipes/:id` | Obtener una receta por ID |
| `PUT` | `/recipes/:id` | Actualizar una receta |
| `DELETE` | `/recipes/:id` | Eliminar una receta |

### 🧂 Ingredientes (dentro de recetas)
| Método | Ruta | Descripción |
|--------|------|-------------|
| `POST` | `/recipes/:id/ingredients` | Agregar ingrediente a una receta |
| `GET` | `/recipes/:id/ingredients` | Obtener ingredientes de una receta |
| `DELETE` | `/recipes/:id/ingredients/:ingredientId` | Eliminar un ingrediente |

### 🔍 Búsqueda
| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/recipes/search/by-ingredient/:name` | Buscar recetas por nombre de ingrediente |

---

## 🧠 Ejemplo de uso con Postman

**Agregar ingrediente a una receta:**
```http
POST http://localhost:3000/recipes/6707058a23d91abcf28f4dad/ingredients
Content-Type: application/json

{
  "name": "Sal"
}
```

**Buscar recetas por ingrediente:**
```http
GET http://localhost:3000/recipes/search/by-ingredient/queso
```

---

## 👨‍💻 Autores

- **Fabian Camilo Pertuz Torres**  
- **Carlos Mario Villamizar Medina**

