import { createRoot } from "react-dom/client";

const root = document.getElementById("root")!;
const cloudEnabled = import.meta.env.VITE_ENABLE_CLOUD === "true" &&
  !!import.meta.env.VITE_SUPABASE_URL && !!import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const mode = new URLSearchParams(window.location.search).get("mode");
let cloudSelected = mode === "cloud";
try {
  if (mode === "cloud") sessionStorage.setItem("lifeos-mode", "cloud");
  if (mode === "demo") sessionStorage.removeItem("lifeos-mode");
  cloudSelected = mode !== "demo" && (cloudSelected || sessionStorage.getItem("lifeos-mode") === "cloud");
} catch { /* Browser storage may be disabled. */ }

if (cloudEnabled && mode !== "demo" && (cloudSelected || window.location.pathname !== "/")) {
  import("./index.css");
  import("./App.tsx").then(({ default: App }) => createRoot(root).render(<App />));
  const link = document.createElement("a");
  link.href = "/?mode=demo";
  link.textContent = "Back to portfolio demo";
  link.style.cssText = "position:fixed;bottom:16px;right:16px;z-index:100;padding:11px 14px;color:white;background:#285940;border-radius:9px;font:600 12px system-ui";
  document.body.append(link);
} else {
  import("./demo.css");
  import("./demo.js").then(() => {
    if (cloudEnabled) {
      const link = document.createElement("a");
      link.href = "/?mode=cloud";
      link.textContent = "Open connected workspace";
      link.style.cssText = "display:block;text-align:center;padding:14px;color:#285940;background:#edf3e8;font:600 13px system-ui";
      document.body.insertBefore(link, document.body.firstChild);
    }
  });
}
