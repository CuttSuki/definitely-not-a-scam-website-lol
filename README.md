# definitely-not-a-scam-website-lol

A self-contained static awareness demo with no build step or dependencies.
The login form is fictional: use only made-up details. Its inputs are cleared
on submission and reset, and are not sent or stored by the site.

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
