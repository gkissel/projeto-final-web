import { defineConfig } from "@kubb/core";
import { pluginClient } from "@kubb/plugin-client";
import { pluginOas } from "@kubb/plugin-oas";
import { pluginTs } from "@kubb/plugin-ts";

export default defineConfig(() => {
  return [
    {
      name: "productsApi",
      root: ".",
      input: {
        path: "../products-api/swagger.json",
      },
      output: {
        path: "./src/gen/products",
      },
      plugins: [
        pluginOas(),

        pluginTs({
          output: {
            path: "./types",
          },
        }),

        pluginClient({
          output: {
            path: "./requests",
          },
          dataReturnType: "full",
          importPath: "@/lib/api-client.ts",
          client: "fetch",
        }),
      ],
    },
    {
      name: "authApi",
      root: ".",
      input: {
        path: "../products-api/swagger-auth.json",
      },
      output: {
        path: "./src/gen/auth",
      },
      plugins: [
        pluginOas(),

        pluginTs({
          output: {
            path: "./types",
          },
        }),

        pluginClient({
          output: {
            path: "./requests",
          },
          dataReturnType: "full",
          importPath: "@/lib/auth-client.ts",
          client: "fetch",
        }),
      ],
    },
  ];
});
