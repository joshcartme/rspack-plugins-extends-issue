import { defineConfig } from "@rspack/cli";

const PLUGIN_NAME = "MyBasePlugin";

export class MyBasePlugin {
	apply(compiler) {
		compiler.hooks.compilation.tap(PLUGIN_NAME, (compilation) => {
			console.log("MyBasePlugin: The Rspack build process is starting!");
		});
	}
}

export default defineConfig({
	plugins: [new MyBasePlugin()],
});
