# Contributing

Bug reports, ideas and code are all welcome. For anything bigger than a fix, open an issue first so we can agree on the direction before you spend time on it.

## Run it

```sh
cd web/public && python3 -m http.server 8000
```

Open http://localhost:8000/game/, edit a file, and reload. There's nothing to install or compile. If an old version keeps showing, turn on "Bypass for network" under **Application > Service workers** in your browser's developer tools.

## Where things are

| In `web/public/game/` | |
| --- | --- |
| `main.js` | The screens, the turn loop, and drawing each frame |
| `rules.js`, `trade.js`, `missions.js`, `corps.js` | Combat and tech, prices, jobs, factions |
| `worlds.js` | The galaxy, star systems and planets |
| `models.js`, `fleets.js`, `ports.js`, `gates.js` | 3D models, all made in code |
| `gl.js`, `sprites.js` | The WebGL renderer and its effects |
| `globe.js` | The technology globe |
| `sound.js`, `keys.js` | Sounds, all made in code, and the keyboard shortcuts |
| `boot.js` | The loading screen and its remarks. New ones are welcome. |

## Before you open a pull request

- Run `node scripts/build-sw.mjs` if you changed anything in `web/public`. The checks fail without it.
- Play a few turns on a phone-sized screen and on a large one.
- Make sure a game started on an older version still carries on. Fill in missing values instead of assuming they're there.
- The game makes no network requests and uses no outside libraries. Please keep it that way.
- Ships, names and art must be original. Nothing from other games, films or shows.

By contributing, you agree that your work is shared under the project's [GPL-3.0-or-later](LICENSE) license.
