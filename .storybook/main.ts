// .storybook/main.ts
import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
    stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],

    // This is the corrected addons array
    addons: [
        '@storybook/addon-a11y',
        "@storybook/addon-links",
        "@storybook/addon-essentials",
        "@storybook/addon-interactions",
    ],

    framework: {
        name: "@storybook/react-vite",
        options: {},
    },

    docs: {
        autodocs: "tag",
    },

    core: {
        disableWhatsNewNotifications: true
    }
};
export default config;