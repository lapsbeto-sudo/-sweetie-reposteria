# Sweetie Reposteria

Tienda de postres artesanales con delivery a domicilio via WhatsApp.

## Stack

- **Frontend:** React + Vite + Tailwind CSS
- **Backend:** Express + MongoDB
- **Deploy:** Vercel (client) + Railway (server)

## Instalacion

```bash
# Instalar dependencias
cd client && npm install
cd ../server && npm install

# Configurar variables de entorno
cp server/.env.example server/.env
cp client/.env.example client/.env

# Poblar base de datos
cd server && npm run seed

# Ejecutar en desarrollo
# Terminal 1:
cd client && npm run dev

# Terminal 2:
cd server && npm run dev
```

## Variables de entorno

### Server (.env)
- `PORT` - Puerto del servidor (default: 5000)
- `MONGODB_URI` - URI de conexion a MongoDB
- `ADMIN_PASSWORD` - Contrasena de administrador
- `CLIENT_URL` - URL del frontend (default: http://localhost:5173)

### Client (.env)
- `VITE_API_URL` - URL de la API (default: http://localhost:5000/api)

## Deploy

### Frontend (Vercel)
1. Conectar repositorio a Vercel
2. Configurar Root Directory: `client`
3. Agregar variables de entorno

### Backend (Railway)
1. Conectar repositorio a Railway
2. Configurar Root Directory: `server`
3. Agregar variables de entorno
