# Deployment Guide - VITA-INK

## Dockerfile + Nginx (único método soportado)

El proyecto se despliega con una imagen Docker multi-stage:
- Stage 1 (`node:20-alpine`): instala dependencias con pnpm y corre `pnpm build`
- Stage 2 (`nginx:1.25-alpine`): sirve los archivos estáticos de `dist/`

Resultado: imagen final de ~30MB, startup <1 segundo, sin necesidad de un runtime de Node.js en producción.

**Puerto**: Nginx escucha en el **80** fijo (`nginx.conf`, `listen 80`). No es configurable por variable de entorno — es el puerto que cualquier plataforma basada en Docker (Railway, Dokploy, etc.) debe usar como *target port* del servicio.

## Archivos de configuración

| Archivo | Propósito |
|---------|-----------|
| `Dockerfile` | Build multi-stage: Node.js (build) + Nginx (runtime) |
| `nginx.conf` | Sirve `dist/`, cachea assets, SPA fallback, endpoint `/health` |
| `.dockerignore` | Archivos a ignorar en el build Docker |
| `.npmrc` | Config de pnpm (`shamefully-hoist`, `strict-peer-dependencies`) |
| `pnpm-workspace.yaml` | Allowlist de scripts de build nativos (sharp, esbuild) |
| `.node-version` / `.nvmrc` | Node.js 20.17.0, para desarrollo local |
| `astro.config.mjs` | `output: 'static'` (SSG) |

> Antes existían también `nixpacks.toml`, `railpack-plan.json`, `Procfile` y `.railpackignore` de intentos previos de deploy sin Docker. Se eliminaron: el Dockerfile es el único método que se usa y mantiene.

## Desplegar en Railway

1. **Crear servicio** desde el repo de GitHub, rama a desplegar.
2. Railway detecta el `Dockerfile` automáticamente y lo usa como build method.
3. **Settings → Networking → target port**: asegurate que sea **80** (el mismo del `EXPOSE 80` del Dockerfile). Si Railway lo dejó en otro puerto (por ejemplo heredado de una config anterior), el deploy va a construir bien pero el dominio va a tirar "Application failed to respond" porque el proxy le pega a un puerto donde no hay nada escuchando.
4. No hace falta configurar variables de entorno para que el sitio sirva — es estático.

## Desplegar en Dokploy (alternativa)

Mismo Dockerfile funciona sin cambios:
- Build pack: **Dockerfile** (autodetectado)
- Container Port: **80**
- Health Check (opcional): `/health`

## Testing antes de desplegar

```bash
# Build de producción
pnpm build

# Servir el build localmente (usa astro preview, no nginx —
# solo para verificar que dist/ funciona, el puerto real en
# producción es el 80 de nginx dentro del contenedor)
pnpm preview
```

Para probar el contenedor real:

```bash
docker build -t vita-ink .
docker run -p 8080:80 vita-ink
# abrir http://localhost:8080
```

## Troubleshooting

### "Application failed to respond" / dominio no conecta
El build y el contenedor están bien, pero el proxy de la plataforma le pega al puerto equivocado. Revisá que el target port configurado en la plataforma sea **80**, igual que el `EXPOSE 80` del Dockerfile.

### Build falla en `pnpm install` con error de Node.js / `node:sqlite`
pnpm más reciente (11+) requiere Node.js 22+. El Dockerfile fija `pnpm@10` para que sea compatible con `node:20-alpine`. Si se actualiza la imagen base a Node 22+, se puede volver a `pnpm@latest`.

### Build falla con "Ignored build scripts: esbuild, sharp"
El `Dockerfile` copia `pnpm-workspace.yaml` antes de `pnpm install` para que se respete el `onlyBuiltDependencies` ahí definido. Si se agregan nuevas dependencias con scripts nativos de instalación, hay que sumarlas a esa lista.

### Sitio en blanco / no carga contenido
- Verificá que `dist/` se generó bien: `pnpm build && ls dist/`
- Revisá los logs de build y runtime en la plataforma
- Probá el contenedor local con `docker run` (ver arriba)

---

**¿Preguntas?** Revisá la [documentación oficial de Astro](https://docs.astro.build/es/guides/deploy/).
