import React from "react";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App({ url }) {
  let Component;

  switch (url) {
    case "/":
    case "/home":
      Component = Home;
      break;
    case "/about":
      Component = About;
      break;
    case "/contact":
      Component = Contact;
      break;
    default:
      Component = () => <div>404 - Page Not Found</div>;
  }

  return <Component />;
}

export default App;
