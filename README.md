# ללא הכנה · Lelo Hachana ("No Prep")

Spin a random topic and talk about it, with no preparation. A small web app for practicing impromptu speaking in Hebrew: explaining science, math and big ideas out loud, on the spot.

**▶ Try it: [lelo-hachana.vercel.app](https://lelo-hachana.vercel.app)**

## What it does

- **Spin for a topic.** A quick shuffle picks one of 196 topics, ending with a burst of confetti. Press **Space** to spin again.
- **Two modes.**
  - **Off the cuff:** everyday topics you can talk about right away, like the Monty Hall problem or the birthday paradox.
  - **Deep research:** harder topics worth a real explanation, like Gödel's incompleteness theorems or Nash equilibrium.
- **11 categories:** math & logic, computer science, physics & astronomy, chemistry, biology, economics, psychology, philosophy, history, earth sciences, and a general mix.
- **Speaking timer** with 1, 2, 3 or 5 minutes.
- **Sound effects** generated in the browser with the Web Audio API (no audio files), with a mute button.
- Fully in Hebrew, with a right-to-left layout.

## Built with

`React 19` `Vite` `Tailwind CSS 4` `Web Audio API` `Vercel`

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

The topics live in [`src/data/topics.js`](src/data/topics.js). To add a topic, give it an `id`, a `title`, a `category` and a `mode` (`off_the_cuff` or `deep_research`).
