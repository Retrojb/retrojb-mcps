// Lets node's test runner import the package's TypeScript sources, which write
// relative imports without an extension, as `moduleResolution: bundler` allows.
export const resolve = async (specifier, context, nextResolve) => {
  try {
    return await nextResolve(specifier, context);
  } catch (error) {
    if (specifier.startsWith(".") && error?.code === "ERR_MODULE_NOT_FOUND") {
      for (const suffix of [".ts", ".tsx", "/index.ts"]) {
        try {
          return await nextResolve(specifier + suffix, context);
        } catch {
          // try the next suffix
        }
      }
    }
    throw error;
  }
};
