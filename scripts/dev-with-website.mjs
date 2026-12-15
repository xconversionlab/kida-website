#!/usr/bin/env node
/**
 * Dev-only launcher for AI Studio live preview:
 * Starts the standalone Next.js corporate site (/website on 127.0.0.1:3001)
 * alongside the root Vite dev server (0.0.0.0:3000) so both apps run together.
 */
import { spawn } from "node:child_process";

const children = [];

function startChild(command, args, opts = {}) {
  const child = spawn(command, args, {
    stdio: "inherit",
    ...opts,
  });
  children.push(child);
  return child;
}

const websiteChild = startChild(
  "npm",
  ["--prefix", "website", "run", "dev", "--", "--port", "3001", "--hostname", "127.0.0.1"],
  {
    env: { ...process.env, NODE_ENV: "development" },
  },
);

const viteChild = startChild(
  "node",
  ["scripts/with-app-env.mjs", "vite", "dev", "--host", "0.0.0.0", "--port", "3000"],
  {
    env: { ...process.env },
  },
);

function shutdown(signal) {
  for (const child of children) {
    if (!child.killed) {
      child.kill(signal);
    }
  }
}

for (const sig of ["SIGINT", "SIGTERM", "SIGHUP"]) {
  process.on(sig, () => {
    shutdown(sig);
    process.exit(0);
  });
}

websiteChild.on("exit", (code) => {
  if (code && code !== 0) {
    console.error(`[dev-with-website] website server exited with code ${code}`);
  }
});

viteChild.on("exit", (code) => {
  shutdown("SIGTERM");
  process.exit(code ?? 0);
});
