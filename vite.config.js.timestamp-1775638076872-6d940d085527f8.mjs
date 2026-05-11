import "node:module";
import { URL, fileURLToPath } from "url";
import { defineConfig } from "vite";
import { resolve } from "path";
import { tmpdir } from "os";
import { devLogger } from "@meituan-nocode/vite-plugin-dev-logger";
import { devHtmlTransformer, prodHtmlTransformer } from "@meituan-nocode/vite-plugin-nocode-html-transformer";
import react from "@vitejs/plugin-react";
import.meta.url;
//#endregion
//#region vite.config.js
const __vite_injected_original_dirname = "E:\\Desktop\\项目大作业\\nocode";
const __vite_injected_original_import_meta_url = "file:///E:/Desktop/%E9%A1%B9%E7%9B%AE%E5%A4%A7%E4%BD%9C%E4%B8%9A/nocode/vite.config.js";
const CHAT_VARIABLE = process.env.CHAT_VARIABLE || "";
const PUBLIC_PATH = process.env.PUBLIC_PATH || "";
const isProdEnv = process.env.NODE_ENV === "production";
const publicPath = isProdEnv && CHAT_VARIABLE ? PUBLIC_PATH + "/" + CHAT_VARIABLE : PUBLIC_PATH + "/";
const outDir = isProdEnv && CHAT_VARIABLE ? "build/" + CHAT_VARIABLE : "build";
async function loadPlugins() {
	const plugins = isProdEnv ? CHAT_VARIABLE ? [react(), prodHtmlTransformer(CHAT_VARIABLE)] : [react()] : [
		devLogger({
			dirname: resolve(tmpdir(), ".nocode-dev-logs"),
			maxFiles: "3d"
		}),
		react(),
		devHtmlTransformer(CHAT_VARIABLE)
	];
	if (process.env.NOCODE_COMPILER_PATH) {
		const { componentCompiler } = await import(process.env.NOCODE_COMPILER_PATH);
		plugins.push(componentCompiler());
	}
	return plugins;
}
var vite_config_default = defineConfig(async () => {
	return {
		server: {
			host: "::",
			port: "8080",
			hmr: { overlay: false }
		},
		plugins: await loadPlugins(),
		base: publicPath,
		build: { outDir },
		resolve: { alias: [{
			find: "@",
			replacement: fileURLToPath(new URL("./src", __vite_injected_original_import_meta_url))
		}, {
			find: "lib",
			replacement: resolve(__vite_injected_original_dirname, "lib")
		}] }
	};
});
//#endregion
export { vite_config_default as default };

//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidml0ZS5jb25maWcuanMiLCJuYW1lcyI6W10sInNvdXJjZXMiOlsiRTovRGVza3RvcC/pobnnm67lpKfkvZzkuJovbm9jb2RlL3ZpdGUuY29uZmlnLmpzIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IGZpbGVVUkxUb1BhdGgsIFVSTCB9IGZyb20gJ3VybCc7XG5pbXBvcnQgeyBkZWZpbmVDb25maWcgfSBmcm9tICd2aXRlJztcbmltcG9ydCB7IHJlc29sdmUgfSBmcm9tICdwYXRoJztcbmltcG9ydCB7IHRtcGRpciB9IGZyb20gJ29zJztcbmltcG9ydCB7IGRldkxvZ2dlciB9IGZyb20gJ0BtZWl0dWFuLW5vY29kZS92aXRlLXBsdWdpbi1kZXYtbG9nZ2VyJztcbmltcG9ydCB7XG4gIGRldkh0bWxUcmFuc2Zvcm1lcixcbiAgcHJvZEh0bWxUcmFuc2Zvcm1lcixcbn0gZnJvbSAnQG1laXR1YW4tbm9jb2RlL3ZpdGUtcGx1Z2luLW5vY29kZS1odG1sLXRyYW5zZm9ybWVyJztcbmltcG9ydCByZWFjdCBmcm9tICdAdml0ZWpzL3BsdWdpbi1yZWFjdCc7XG5cbmNvbnN0IENIQVRfVkFSSUFCTEUgPSBwcm9jZXNzLmVudi5DSEFUX1ZBUklBQkxFIHx8ICcnO1xuY29uc3QgUFVCTElDX1BBVEggPSBwcm9jZXNzLmVudi5QVUJMSUNfUEFUSCB8fCAnJztcblxuY29uc3QgaXNQcm9kRW52ID0gcHJvY2Vzcy5lbnYuTk9ERV9FTlYgPT09ICdwcm9kdWN0aW9uJztcbmNvbnN0IHB1YmxpY1BhdGggPSAoaXNQcm9kRW52ICYmIENIQVRfVkFSSUFCTEUpXG4gID8gUFVCTElDX1BBVEggKyAnLycgKyBDSEFUX1ZBUklBQkxFXG4gIDogUFVCTElDX1BBVEggKyAnLyc7XG5jb25zdCBvdXREaXIgPSAoaXNQcm9kRW52ICYmIENIQVRfVkFSSUFCTEUpID8gJ2J1aWxkLycgKyBDSEFUX1ZBUklBQkxFIDogJ2J1aWxkJztcblxuYXN5bmMgZnVuY3Rpb24gbG9hZFBsdWdpbnMoKSB7XG4gIGNvbnN0IHBsdWdpbnMgPSBpc1Byb2RFbnZcbiAgPyBDSEFUX1ZBUklBQkxFXG4gICAgPyBbcmVhY3QoKSwgcHJvZEh0bWxUcmFuc2Zvcm1lcihDSEFUX1ZBUklBQkxFKV1cbiAgICA6IFtyZWFjdCgpXVxuICA6IFtcbiAgICAgIGRldkxvZ2dlcih7XG4gICAgICAgIGRpcm5hbWU6IHJlc29sdmUodG1wZGlyKCksICcubm9jb2RlLWRldi1sb2dzJyksXG4gICAgICAgIG1heEZpbGVzOiAnM2QnLFxuICAgICAgfSksXG4gICAgICByZWFjdCgpLFxuICAgICAgZGV2SHRtbFRyYW5zZm9ybWVyKENIQVRfVkFSSUFCTEUpLFxuICAgIF07XG5cbiAgaWYgKHByb2Nlc3MuZW52Lk5PQ09ERV9DT01QSUxFUl9QQVRIKSB7XG4gICAgY29uc3QgeyBjb21wb25lbnRDb21waWxlciB9ID0gYXdhaXQgaW1wb3J0KHByb2Nlc3MuZW52Lk5PQ09ERV9DT01QSUxFUl9QQVRIKTtcbiAgICBwbHVnaW5zLnB1c2goY29tcG9uZW50Q29tcGlsZXIoKSk7XG4gIH1cbiAgcmV0dXJuIHBsdWdpbnM7XG59XG5cbi8vIGh0dHBzOi8vdml0ZWpzLmRldi9jb25maWcvXG5leHBvcnQgZGVmYXVsdCBkZWZpbmVDb25maWcoYXN5bmMgKCkgPT4ge1xuICBjb25zdCBwbHVnaW5zID0gYXdhaXQgbG9hZFBsdWdpbnMoKTtcbiAgXG4gIHJldHVybiB7XG4gICAgc2VydmVyOiB7XG4gICAgICBob3N0OiAnOjonLFxuICAgICAgcG9ydDogJzgwODAnLFxuICAgICAgaG1yOiB7XG4gICAgICAgIG92ZXJsYXk6IGZhbHNlLFxuICAgICAgfSxcbiAgICB9LFxuICAgIHBsdWdpbnMsXG4gICAgYmFzZTogcHVibGljUGF0aCxcbiAgICBidWlsZDoge1xuICAgICAgb3V0RGlyLFxuICAgIH0sXG4gICAgcmVzb2x2ZToge1xuICAgICAgYWxpYXM6IFtcbiAgICAgICAge1xuICAgICAgICAgIGZpbmQ6ICdAJyxcbiAgICAgICAgICByZXBsYWNlbWVudDogZmlsZVVSTFRvUGF0aChuZXcgVVJMKCcuL3NyYycsIGltcG9ydC5tZXRhLnVybCkpLFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgZmluZDogJ2xpYicsXG4gICAgICAgICAgcmVwbGFjZW1lbnQ6IHJlc29sdmUoX19kaXJuYW1lLCAnbGliJyksXG4gICAgICAgIH0sXG4gICAgICBdLFxuICAgIH0sXG4gIH07XG59KTtcbiJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7QUFBQSxNQUFNLG1DQUFrQztBQUFBLE1BQUEsMkNBQUE7QUFXeEMsTUFBTSxnQkFBZ0IsUUFBUSxJQUFJLGlCQUFpQjtBQUNuRCxNQUFNLGNBQWMsUUFBUSxJQUFJLGVBQWU7QUFFL0MsTUFBTSxZQUFZLFFBQVEsSUFBSSxhQUFhO0FBQzNDLE1BQU0sYUFBYyxhQUFhLGdCQUM3QixjQUFjLE1BQU0sZ0JBQ3BCLGNBQWM7QUFDbEIsTUFBTSxTQUFVLGFBQWEsZ0JBQWlCLFdBQVcsZ0JBQWdCO0FBRXpFLGVBQWUsY0FBYztDQUMzQixNQUFNLFVBQVUsWUFDZCxnQkFDRSxDQUFDLE9BQU8sRUFBRSxvQkFBb0IsY0FBYyxDQUFBLEdBQzVDLENBQUMsT0FBTyxDQUFBLEdBQ1Y7RUFDRSxVQUFVO0dBQ1IsU0FBUyxRQUFRLFFBQVEsRUFBRSxtQkFBbUI7R0FDOUMsVUFBVTtHQUNYLENBQUM7RUFDRixPQUFPO0VBQ1AsbUJBQW1CLGNBQWM7RUFDbEM7QUFFSCxLQUFJLFFBQVEsSUFBSSxzQkFBc0I7RUFDcEMsTUFBTSxFQUFFLHNCQUFzQixNQUFNLE9BQU8sUUFBUSxJQUFJO0FBQ3ZELFVBQVEsS0FBSyxtQkFBbUIsQ0FBQzs7QUFFbkMsUUFBTzs7QUFJVCxJQUFBLHNCQUFlLGFBQWEsWUFBWTtBQUd0QyxRQUFPO0VBQ0wsUUFBUTtHQUNOLE1BQU07R0FDTixNQUFNO0dBQ04sS0FBSyxFQUNILFNBQVMsT0FDVjtHQUNGO0VBQ0QsU0FWYyxNQUFNLGFBQWE7RUFXakMsTUFBTTtFQUNOLE9BQU8sRUFDTCxRQUNEO0VBQ0QsU0FBUyxFQUNQLE9BQU8sQ0FDTDtHQUNFLE1BQU07R0FDTixhQUFhLGNBQWMsSUFBSSxJQUFJLFNBQUEseUNBQXlCLENBQUM7R0FDOUQsRUFDRDtHQUNFLE1BQU07R0FDTixhQUFhLFFBQUEsa0NBQW1CLE1BQU07R0FDdkMsQ0FDRixFQUNGO0VBQ0Y7RUFDRCJ9