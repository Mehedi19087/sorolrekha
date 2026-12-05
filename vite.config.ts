import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ["VITE_", "NEXT_PUBLIC_"]);

  return {
    plugins: [react()],
    resolve: {
      alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
    },
    define: {
      "import.meta.env.VITE_SITE_URL": JSON.stringify(
        env.VITE_SITE_URL || env.NEXT_PUBLIC_SITE_URL || "",
      ),
      "import.meta.env.VITE_META_PIXEL_ID": JSON.stringify(
        env.VITE_META_PIXEL_ID || env.NEXT_PUBLIC_META_PIXEL_ID || "",
      ),
    },
  };
});
