import * as nodeModule from "node:module";
import process from "node:process";
import { pathToFileURL } from "node:url";

const appEntry = pathToFileURL(process.argv[1] ?? "package.json").href;

if (!nodeModule.registerHooks) {
  throw new Error(
    "Use a recent version of Node or install @effectionx/inspector in the app project.",
  );
}

// The CLI can come from npm's cache. Load the app's Effection instance for
// Inspector and its dependencies while the preload is being imported.
const hooks = nodeModule.registerHooks({
  resolve(specifier, context, nextResolve) {
    const isEffection = specifier === "effection" || specifier.startsWith("effection/");
    return nextResolve(specifier, isEffection ? { ...context, parentURL: appEntry } : context);
  },
});

try {
  await import("../loader.ts");
} finally {
  hooks.deregister();
}
