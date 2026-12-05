# ToolSpot

Independent static website for ToolSpot. Deploy this repository as its own Cloudflare Pages project.

The site contains 34 browser-based utilities across writing, conversion, development, calculation, and security. Tool pages, the categorized catalogue, and `sitemap.xml` are generated from `tools/build-toolspot.js` and `tools/extra-tools.js`:

```sh
node tools/build-toolspot.js
```

Tool inputs are processed in the browser. The site uses its existing AdSense publisher ID and `ads.txt` entry.
