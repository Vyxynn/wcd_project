import express from "express";
import { createServer as createViteServer } from "vite";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const isProduction = process.env.NODE_ENV === "production";

async function createServer() {
  const app = express();
  let vite;

  if (!isProduction) {
    vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "custom",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(resolve(__dirname, "dist/client")));
  }

  // Route handler - use middleware to catch all routes
  app.use(async (req, res) => {
    try {
      const url = req.originalUrl;
      let template, render;

      if (!isProduction) {
        template = await vite.transformIndexHtml(
          url,
          `<!DOCTYPE html>
<html>
  <head>
    <title>SSR App</title>
  </head>
  <body>
    <div id="root"><!--app-html--></div>
    <script type="module" src="/src/entry-client.jsx"></script>
  </body>
</html>`
        );
        render = (await vite.ssrLoadModule("/src/entry-server.jsx")).render;
      } else {
        // Production mode would load built files
        template = `<!DOCTYPE html>
<html>
  <head>
    <title>SSR App</title>
  </head>
  <body>
    <div id="root"><!--app-html--></div>
  </body>
</html>`;
      }

      const appHtml = render ? render(url) : "";
      const html = template.replace("<!--app-html-->", appHtml);

      res.status(200).set({ "Content-Type": "text/html" }).end(html);
    } catch (e) {
      vite?.ssrFixStacktrace(e);
      console.error(e);
      res.status(500).end(e.message);
    }
  });

  app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
  });
}

createServer();
