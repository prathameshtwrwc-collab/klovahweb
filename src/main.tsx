import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

// Old /#/page links keep working after the move to real addresses.
// Leading slashes are collapsed so a crafted link cannot point to another site.
const legacyPath = () =>
  window.location.hash.startsWith('#/') ? window.location.hash.slice(1).replace(/^[\/\\]+/, '/') : null;

const initialPath = legacyPath();
if (initialPath) window.history.replaceState(null, '', initialPath);

window.addEventListener('hashchange', () => {
  const path = legacyPath();
  if (path) window.location.replace(path);
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
