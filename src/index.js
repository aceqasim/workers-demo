/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run `npm run dev` in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run `npm run deploy` to publish your worker
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */

export default {

	async fetch(request, env, ctx) {
		const apiUUrl = "https://dummyjson.com/c/19a5-be0e-4953-9867"
		const response = await fetch(apiUUrl)

		return response;
	},
};
