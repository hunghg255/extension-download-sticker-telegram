import { defineConfig } from 'wxt';

// See https://wxt.dev/api/config.html
export default defineConfig({
  manifest: {
    name: "Download Sticker Telegram",
    permissions: ["activeTab"], // Required for accessing the active tab
  },
  modules: ['@wxt-dev/module-react'],
});
