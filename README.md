<div align="center">

<img src="docs/media/hero.gif" alt="Astra-G. Ships cross above a night-side world with glowing cities, storms and an aurora, then jump away in a flash of light" width="960">

One small ship. A few credits. Five factions who haven't made up their minds about you.

[![Latest release](https://img.shields.io/github/v/release/xaricx/astra-g?label=release&color=19e6f0&labelColor=05060c)](https://github.com/xaricx/astra-g/releases/latest)
[![Checks](https://img.shields.io/github/actions/workflow/status/xaricx/astra-g/checks.yml?branch=main&label=checks&labelColor=05060c)](https://github.com/xaricx/astra-g/actions/workflows/checks.yml)
[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-ffd166?labelColor=05060c)](LICENSE)
![Plays offline](https://img.shields.io/badge/plays-offline-8fe3a8?labelColor=05060c)

**[Download](#-download)** · **[How to play](#-flight-school)** · **[Host it with Docker](#-run-your-own-port)** · **[Contribute](CONTRIBUTING.md)**

</div>

---

Astra-G is a turn-based game of trade, war and diplomacy on a hex grid. Haul food to a hungry mining town, run contraband past the patrols, hunt pirates, or build a port of your own. Wars break out and borders move whether you take a side or not. You win when every faction is either your ally or gone.

It's free, it plays offline, and there are no ads, accounts or tracking.

<div align="center">

### Worlds to find

<img src="docs/media/worlds.gif" alt="Seven turning planets: lava, desert, living, gas giant, ocean, ice and toxic" width="960">

### Factions to win over, or not

<img src="docs/media/fleet.gif" alt="The flagships of the five factions, turning: Aurelian Yards, Halcyon Line, Vantor Group, Korrin Salvage and Orbital Combine" width="960">

<sub>Every ship and planet here is a real 3D model from the game.</sub>

</div>

## 🛰 From the bridge

| Cross a living system | Jump between the stars |
| :---: | :---: |
| <img src="docs/media/flight.gif" alt="A ship crosses a star system past planets, ports and asteroids" width="430"> | <img src="docs/media/jump.gif" alt="A ship jumps through a gate into a bending rainbow tunnel" width="430"> |
| **Settle disagreements** | **Chart your next move** |
| <img src="docs/media/fight.gif" alt="A gunship trades fire with two pirate raiders" width="430"> | <img src="docs/media/star-map.jpg" alt="The star map, with faction colors, war zones and jump range" width="430"> |
| **Work the market** | **Choose what to become** |
| <img src="docs/media/trade.jpg" alt="The trading screen at a farm colony" width="430"> | <img src="docs/media/tech.gif" alt="The technology globe turning under the player's finger" width="430"> |

- **Five factions** with their own ships, ports, gates and opinions of you
- **Nineteen kinds of job**, from parcels and rescues to escorts, sieges and peace talks
- **Eight ship classes** in each faction's style, with weapons and shields to fit
- **A globe of technology** to spin and explore, from bigger holds to engines that jump without a gate
- **Ports you found yourself**, then build up and defend

## 🚀 Download

| Your device | Get it | First launch |
| --- | --- | --- |
| **Android** 7 or later | [**Astra-G-Android.apk**](https://github.com/xaricx/astra-g/releases/latest/download/Astra-G-Android.apk) | Open the file. If Android asks, allow your browser to install apps, then tap Install. |
| **Windows** 10 or 11, 64-bit | [**Astra-G-Windows.exe**](https://github.com/xaricx/astra-g/releases/latest/download/Astra-G-Windows.exe) | Nothing to install, just double-click. If Windows warns you, choose **More info**, then **Run anyway**. |
| **Mac**, Apple silicon | [**Astra-G-Mac-arm64.zip**](https://github.com/xaricx/astra-g/releases/latest/download/Astra-G-Mac-arm64.zip) | Unzip and open it. When macOS stops it, go to **System Settings > Privacy & Security** and choose **Open Anyway**. |
| **Mac**, Intel | [**Astra-G-Mac-x64.zip**](https://github.com/xaricx/astra-g/releases/latest/download/Astra-G-Mac-x64.zip) | Same as above. |
| **Ubuntu** 22.04 or later, 64-bit | [**Astra-G-Linux.deb**](https://github.com/xaricx/astra-g/releases/latest/download/Astra-G-Linux.deb) | Open it with App Center, or run `sudo apt install ./Astra-G-Linux.deb`. Astra-G then appears among your apps. |
| **Other Linux**, 64-bit | [**Astra-G-Linux.AppImage**](https://github.com/xaricx/astra-g/releases/latest/download/Astra-G-Linux.AppImage) | Nothing to install. Allow it to run (`chmod +x Astra-G-Linux.AppImage`), then double-click. Some systems need the `libfuse2` package. |
| **iPhone, iPad** | The web version | [Host it](#-run-your-own-port), open it in Safari, then use **Share > Add to Home Screen**. |

The warnings appear because the Windows and Mac apps aren't signed with a paid certificate. Each download has a `.sha256` file beside it on the [releases page](https://github.com/xaricx/astra-g/releases) if you'd like to check that it arrived intact.

Your game saves by itself, on your device. On Windows the saves sit in an `Astra-G Saves` folder beside the program, so you can carry both on a USB stick.

## 🧭 Flight school

**Your goal:** make every faction your ally, or make it history.

1. **Move.** Tap a tile in the outlined area to fly there. Double-tap a faraway tile to set a course and go. Drag to look around, and pinch or scroll to zoom.
2. **Dock and trade.** Fly onto a port, then open **Trade**. Buy what's made there, because it's cheap, and sell where it's wanted.
3. **Take a job.** **Jobs** at a port pay better than small-time trading, and they show a faction whose side you're on.
4. **End your turn.** Other ships move, prices shift, and your moves come back. There's no clock, so take your time.
5. **Jump.** Fly to a gate, open the **Map**, and pick a star inside the dashed circle.
6. **Fight, or don't.** A red ring marks an enemy in range, with the damage you'd do. Tap it to fire. Pirates often take a payment instead.
7. **Grow.** Spend credits on **Tech**, buy better **Ships**, and found your own ports.

**Tips from old hands**

- Patrols scan cargo. Stardust is banned in many places, and it pays well for a reason.
- Helping one faction can annoy its enemies. If a faction dislikes you, its ports offer worse prices and fewer jobs, and its warships may attack.
- Repair before you jump. Quiet systems are quiet because nobody patrols them.
- Bored of a long haul? Turn on **Auto** and your ship follows its course by itself.

## 🐳 Run your own port

The web version comes as a small, ready-made [Docker](https://docs.docker.com/get-started/get-docker/) image for Intel, AMD and ARM servers:

```sh
docker run -d --name astra-g --restart unless-stopped -p 8095:8080 ghcr.io/xaricx/astra-g:latest
```

Then open <http://localhost:8095>. For Docker Compose, updates, reverse proxies and building it yourself, see the [web guide](web/README.md).

## 🔧 Under the hull

| Folder | What's inside |
| --- | --- |
| [`web/`](web) | The game, the title screen and the Docker setup. Everything else wraps this. |
| [`android/`](android) | The Android app. No permissions and no Google services. |
| [`desktop/`](desktop) | The Windows, Mac and Linux apps, made with Electron |
| [`docs/`](docs) | Release guide and the pictures on this page |
| [`fastlane/`](fastlane), [`fdroid/`](fdroid) | App store text and a draft for F-Droid |

The game is plain JavaScript and WebGL 2, with no framework, no libraries and no build step. To change something, edit a file and reload the page. [CONTRIBUTING.md](CONTRIBUTING.md) has the details.

## 📜 The fine print

**Privacy.** The game never connects to anything. Saves stay on your device.

**How it was made.** Designed and directed by Aric. The code, models and artwork were made with the help of Claude, an AI model from Anthropic.

**License.** [GPL-3.0-or-later](LICENSE): use it, change it and share it, as long as versions you share stay open too. The Chakra Petch font is under the [SIL Open Font License](LICENSES/Chakra-Petch-OFL-1.1.txt).

<div align="center"><br><i>Fly safe out there. Or at least fly profitably.</i></div>
