import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { App } from "@/App";
import { initializeMetaPixel } from "@/lib/meta-pixel";
import "./globals.css";

initializeMetaPixel();

const root = document.getElementById("root")!;
const app = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

const pathname = window.location.pathname.replace(/\/+$/, "") || "/";
if (root.dataset.prerenderedPath === pathname) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
