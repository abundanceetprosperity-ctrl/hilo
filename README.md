# Hilo

Plataforma propia para crear cursos de inglés, compartirlos con alumnos por un enlace
(sin registro) y seguir su progreso. Hecha con Node (sin dependencias externas) y SQLite.

## Arrancar en local
Requiere Node 22.5 o superior.

```bash
node server.js
```
Luego abre http://localhost:3000

Variables opcionales: `PORT`, `HOST`, `DATA_DIR`.

## Qué incluye
- Cursos con unidades, lecciones (texto + audio/vídeo) y ejercicios autocorregidos.
- Dos cursos de ejemplo con contenido original (A1 y A2).
- Grupos con enlace para alumnos y panel de progreso con avisos.
- Generador de tests e informe semanal automático.
- Funciones de IA opcionales (requieren Claude Code en el servidor).

## Publicar
La carpeta `deploy/` incluye los archivos de ejemplo para servirlo con nginx y systemd.
