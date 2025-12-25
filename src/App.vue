<!-- src/App.vue -->
<template>
  <theme
    :app-name="appName"
    :menu="menu"
    :dropdown-menu="dropdownMenu"
  />
</template>

<script>
import { Theme } from "@cod-network/ui-theme-bo";
import { menu } from "./menu";
import { dropdownMenu } from "./dropdown-menu";

export default {
  name: "App",
  components: {
    Theme,
  },
  data() {
    return {
      appName: import.meta.env.VITE_APP_NAME,
      menu: menu,
      dropdownMenu: dropdownMenu,
    };
  },
};
</script>
