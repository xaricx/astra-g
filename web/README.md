# Astra-G on the web

A title screen, the game, and a small web server to deliver them. The container runs without root, with a read-only file system, and answers on port 8080 inside.

## Docker Compose

```sh
docker compose up -d --build     # start it, then open http://localhost:8095
docker compose logs -f           # see what it's doing
docker compose down              # stop it
```

To use another port, copy `.env.example` to `.env` and change `ASTRA_G_PORT`.

**To update:** `git pull && docker compose up -d --build`

## Plain Docker

```sh
docker build -t astra-g .
docker run -d --name astra-g --restart unless-stopped -p 8095:8080 astra-g
```

Each release also puts a ready-made image at `ghcr.io/xaricx/astra-g:latest`, for Intel, AMD and ARM servers.

## Portainer

1. Go to **Stacks > Add stack > Repository**.
2. Enter `https://github.com/xaricx/astra-g` as the repository URL and `web/compose.yaml` as the compose path.
3. To change the port, add an environment variable named `ASTRA_G_PORT`.
4. Choose **Deploy the stack**. To update later, open the stack and choose **Pull and redeploy**.

## Behind a reverse proxy

Point your proxy at port 8095 and serve the site over **HTTPS**. Browsers only allow offline play and "Install app" on secure sites.

If the proxy runs in Docker too, put both on the same network, send traffic to `astra-g:8080`, and remove `ports:` from `compose.yaml`. The game uses relative links, so a path such as `example.com/astra-g/` works as well, as long as the proxy removes that prefix.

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
