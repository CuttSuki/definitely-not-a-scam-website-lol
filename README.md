# definitely-not-a-scam-website-lol

A self-contained static demo with no build step, dependencies, login forms, or
data collection.

## Run locally

Open `index.html` directly in a browser, use VS Code Live Server, or serve the
folder from a terminal:

```text
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to Render

Create a new **Static Site** on Render and use these settings:

- **Build Command:** leave blank
- **Publish Directory:** `.`

The page uses relative asset paths, so `index.html`, `styles.css`, and
`script.js` are ready to serve as-is.
