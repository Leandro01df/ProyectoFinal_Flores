# ProyectoF — Pro Electronic (Entrega Final)

## Resumen

ProyectoF (Pro Electronic) es una Single Page Application de e-commerce construida con React (Vite) y Firestore.

## Estructura

- `src/components` - componentes de UI
- `src/pages` - vistas (Home, Cart, Checkout, Category, ItemDetail)
- `src/context` - CartContext
- `src/firebase` - configuración y scripts relacionados con Firestore
- `src/styles/global.css` - estilos globales (modo dark minimalista)

## Requisitos para ejecutar

1. Tener Node.js y npm instalados.
2. Clonar/descomprimir este proyecto.
3. Instalar dependencias:
   ```bash
   npm install
   ```
4. Crear un archivo `.env` en la raíz del proyecto con tus credenciales de Firebase. Podés usar `.env.example` como guía.

Contenido de ejemplo (.env):
```
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=proyectofinalflores-xxxxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=proyectofinalflores-xxxxx
VITE_FIREBASE_STORAGE_BUCKET=proyectofinalflores-xxxxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:...:web:...
VITE_FIREBASE_MEASUREMENT_ID=G-XXXX
```

5. Cargar productos en Firestore:
   - Opcionalmente ejecutar `node src/firebase/seedFirestore.js` (imprime JSON de productos de ejemplo).
   - O pegar manualmente los objetos en Firestore Console > Firestore Database > products.

6. Ejecutar el proyecto:
   ```bash
   npm run dev
   ```

## Notas
- No subas tu archivo `.env` a GitHub.
- El proyecto está listo para deploy en Vercel/Netlify. Configurá las mismas variables de entorno en el panel de deploy.

## Autor
Leandro
