# San Valentín ❤️

Página web interactiva de San Valentín hecha con **Vite** y **JavaScript vanilla** (sin frameworks). Lista para subir a GitHub y desplegar en Vercel.

## Cómo usar

```bash
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) en el navegador.

## Build para producción

```bash
npm run build
```

La carpeta `dist` queda lista para desplegar.

## Música

Al tocar el corazón se reproduce música romántica (Mixkit, libre uso). Si en **`public`** añades **`romantic-music.mp3`**, puedes cambiar el archivo en `src/main.js` para usar ese en lugar del enlace externo.

## Desplegar en Vercel

1. Sube el proyecto a un repositorio en GitHub.
2. En [vercel.com](https://vercel.com) importa el repo.
3. Vercel detectará el proyecto y usará `npm run build` y la carpeta `dist`. No hace falta cambiar la configuración.

## Estructura

- `index.html` – Entrada HTML
- `src/main.js` – Lógica y escenas
- `src/style.css` – Estilos y animaciones
- `public/` – Recursos estáticos (favicon, opcional: `romantic-music.mp3`)

## Tecnologías

- Vite 5
- Tailwind CSS 3
- HTML, CSS y JavaScript vanilla
