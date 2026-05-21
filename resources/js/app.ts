import { createApp, h } from "vue";
import { createInertiaApp } from "@inertiajs/vue3";
import AppLayout from "./layouts/app-layout.vue";
import "../css/app.css";

createInertiaApp({
  resolve: (name) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const pages = import.meta.glob<{ default: any }>("./pages/**/*.vue", {
      eager: true,
    });
    const page = pages[`./pages/${name}.vue`];
    if (!page) throw new Error(`Page not found: ${name}`);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if (!page.default.layout) (page.default as any).layout = AppLayout;
    return page.default;
  },
  setup({ el, App, props, plugin }) {
    createApp({ render: () => h(App, props) })
      .use(plugin)
      .mount(el);
  },
});

