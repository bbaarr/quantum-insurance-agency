// OpenNext config for deploying to Cloudflare Workers.
// The adapter is installed by the Cloudflare build command (see CLOUDFLARE.md),
// so this file is excluded from the regular TypeScript check.
import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default defineCloudflareConfig();
