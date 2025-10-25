# MongoDB CRUD Demo con Node.js y Postman

## Descripción
Este proyecto es un ejemplo de CRUD completo usando MongoDB como base de datos, Node.js con Express como backend y Postman para probar la API.

Se puede:
- Crear usuarios
- Leer usuarios
- Actualizar usuarios
- Eliminar usuarios

La base de datos usada es MongoDB (demo) y la colección principal es usuarios.

## Instalación
1. Instalar Node.js: https://nodejs.org/
2. Instalar MongoDB Server: https://www.mongodb.com/try/download/community
3. Instalar MongoDB Shell (mongosh): https://www.mongodb.com/try/download/shell
4. Clonar o descargar el proyecto
5. Instalar dependencias:
```
npm install
```
6. Iniciar servidor:
```
node server.js
```

## Uso con Postman
| Método | Endpoint | Body | Función |
|--------|----------|------|---------|
| POST   | /api/users | { "nombre": "Jorge", "edad": 21 } | Crear usuario |
| GET    | /api/users | - | Obtener todos |
| PUT    | /api/users/:id | { "edad": 22 } | Actualizar usuario |
| DELETE | /api/users/:id | - | Eliminar usuario |

## Comandos CLI útiles
### Mongosh
```
mongosh                # Inicia shell de MongoDB
show dbs               # Lista bases de datos
use demo               # Cambia a la DB demo
db.usuarios.find()     # Muestra documentos de usuarios
db.usuarios.insertOne({nombre:"Jorge",edad:21})  # Inserta documento
db.usuarios.updateOne({nombre:"Jorge"},{$set:{edad:22}})  # Actualiza
db.usuarios.deleteOne({nombre:"Jorge"})  # Elimina
db.dropDatabase()      # Elimina la base de datos actual
```

### Node.js
```
node server.js          # Ejecuta el servidor
npm install             # Instala dependencias
```
