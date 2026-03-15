// @ts-check
import { defineConfig, fontProviders } from "astro/config";

// https://astro.build/config
export default defineConfig({
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Comic Sans MS",
      cssVariable: "--font-comic-sans",
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/Comic Sans MS.ttf"],
            weight: "normal",
            style: "normal",
          },
        ],
      },
    },
  ],
});
