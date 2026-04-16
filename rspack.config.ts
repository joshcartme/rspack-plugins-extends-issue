import { defineConfig } from "@rspack/cli";

const PLUGIN_NAME = "MyPlugin";

export class MyPlugin {
	apply(compiler) {
		compiler.hooks.compilation.tap(PLUGIN_NAME, (compilation) => {
			console.log("MyPlugin: The Rspack build process is starting!");
		});
	}
}

export default defineConfig({
	extends: "./config.base.ts",
	// Override or add to the base configuration
	output: {
		filename: "[name].bundle.js",
	},
	plugins: [
		"...", // uncomment this to inherit plugins
		new MyPlugin(),
	],
});
