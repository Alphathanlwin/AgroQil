# AgroQil

**From scattered farm data to timely, verifiable actions.**

AgroQil is a responsive agricultural decision-support prototype focused on rice farming in Myanmar's Ayeyarwady Region. The dashboard brings together illustrative field conditions, risk signals, manual observations, a leaf-photo preview, and an AgriQill assistant demo.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`; run the configured linter with `npm run lint`.

## Prototype scope

This repository currently contains a frontend prototype. Weather, risk, suitability, map, and assistant content use sample values and local demo logic; they are not live satellite/GIS feeds, forecasts, diagnoses, or validated AI recommendations. Uploaded crop images are previewed in the browser and are not sent to a model or server. Verify agricultural decisions with local experts and trusted sources.