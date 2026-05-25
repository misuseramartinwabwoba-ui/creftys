// Use alongside your existing eslint config. Add as second config or merge.
module.exports = {
  rules: {
    // Disallow importing from another package's /src internals
    "no-restricted-imports": ["error", {
      "patterns": ["../*/src/*", "../../*/src/*"],
      "paths": [{
        "name": ".",
        "message": "Do not import across packages using relative paths. Use the package name (@creftys/...)."
      }]
    }],
    // Enforce barrel files
    "import/no-internal-modules": ["error", {
      "allow": ["@creftys/*", "src/*"]
    }]
  }
};
