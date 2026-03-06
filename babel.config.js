module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    plugins: [
      [
        "module-resolver",
        {
          root: ["./src"],
          alias: {
            "@": "./src",
            "@components": "./src/components",
            "@features": "./src/features",
            "@atoms": "./src/components/atoms",
            "@molecules": "./src/components/molecules",
            "@organisms": "./src/components/organisms",
            "@templates": "./src/components/templates",
            "@store": "./src/store",
            "@hooks": "./src/hooks",
            "@context": "./src/context",
            "@utils": "./src/utils",
            "@api": "./src/api",
          },
        },
      ],
    ],
  };
};
