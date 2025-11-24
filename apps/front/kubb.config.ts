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
          importPath: "@/lib/products-client",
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
          importPath: "@/lib/auth-client",
          client: "fetch",
        }),
      ],
    },
    {
      name: "cartApi",
      root: ".",
      input: {
        path: "../cart-api/swagger.json",
      },
      output: {
        path: "./src/gen/cart",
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
          importPath: "@/lib/cart-client",
          client: "fetch",
        }),
      ],
    },
  ];
});
