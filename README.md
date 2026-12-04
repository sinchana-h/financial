# Options Risk Console

A responsive, browser-based options portfolio risk dashboard demonstration.

## Project files

```text
options-risk-console/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── app.js
│   └── risk-engine.js
├── package.json
├── vercel.json
└── README.md
```

## Run locally

No build step or package installation is required.

1. Download or clone this repository.
2. Open `index.html` in a browser.

For a local development server, you can optionally run:

```bash
npx serve .
```

## Deploy to Vercel

1. Push the complete project folder to a GitHub repository.
2. In Vercel, choose **Add New → Project**.
3. Import the GitHub repository.
4. Select **Other** as the framework preset.
5. Leave the build command and install command empty.
6. Set the output directory to `.` (the repository root).
7. Click **Deploy**.

The `vercel.json` file also configures the project as a static site.

## Demo limitations

This is a front-end demonstration with simulated values and a simplified risk calculation module. It does not connect to a broker, exchange, live market feed, or production options-pricing engine. The displayed Greeks and scenario values are illustrative, not investment guidance.