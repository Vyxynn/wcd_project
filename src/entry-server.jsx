import React from "react";
import ReactDOMServer from "react-dom/server";
import App from "./App";

export function render(url) {
  const html = ReactDOMServer.renderToString(<App url={url} />);
  return html;
}
