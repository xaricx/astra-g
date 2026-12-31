# Astra-G on the web

A title screen, the game, and a small web server to deliver them. The container runs without root, with a read-only file system, and answers on port 8080 inside.

## Run the ready-made image

```sh
docker run -d --name astra-g --restart unless-stopped -p 8095:8080 ghcr.io/xaricx/astra-g:latest
```

Open http://localhost:8095. Change `8095` to use another port.

Or with Docker Compose, which also locks the container down a little further. Save this as `compose.yaml` and run `docker compose up -d`. It works as a Portainer stack too.

```yaml
services:
  astra-g:
    image: ghcr.io/xaricx/astra-g:latest
    container_name: astra-g
    restart: unless-stopped
    ports:
      - "8095:8080"
    read_only: true
    tmpfs:
      - /tmp:mode=1777
    cap_drop:
      - ALL
    security_opt:
      - no-new-privileges:true
```

| | |
| --- | --- |
| Port inside the container | `8080`, plain HTTP |
| Health check | Built in. `/healthz` answers `ok`. |
| Volumes and settings | None needed. Each player's game stays in their own browser. |
| Versions | `latest` follows the `main` branch. Each release also has its own number, such as `0.1.0`. |

**To update:** `docker compose pull && docker compose up -d`. With plain Docker, pull the image, then remove the container and run it again. Everyone's game carries on where it was.

## Build it yourself

From this folder:

```sh
docker compose up -d --build
```

To use another port, copy `.env.example` to `.env` and change `ASTRA_G_PORT`.

## Behind a reverse proxy

Send traffic to port 8095 and serve the site over **HTTPS**. Browsers only allow offline play and "Install app" on secure sites.

If the proxy runs in Docker too, put both on the same network, send traffic to `astra-g:8080`, and remove `ports:` from `compose.yaml`. No special headers or WebSocket settings are needed. A player's game belongs to the address they play at, so choose the final address before you share it. The game uses relative links, so a path such as `example.com/astra-g/` works as well, as long as the proxy removes that prefix.

`/healthz` answers `ok` for uptime checks.

## Without Docker

Any web server can host the `public/` folder. To try it on your own computer:

```sh
cd public && python3 -m http.server 8000
```

## What's in `public/`

| | |
| --- | --- |
| `index.html`, `splash.css`, `splash.js` | The title screen, drawn with the game's own engine |
| `game/` | The game. The Android and desktop apps use this folder directly and skip the title screen. |
| `sw.js` | Keeps the game available offline. Made by `node scripts/build-sw.mjs`, so don't edit it by hand. |
