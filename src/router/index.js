import { createRouter, createWebHistory } from "vue-router";

import RemoteHome from "../pages/RemoteHome.vue";
import RemoteUsers from "../pages/RemoteUsers.vue";
import RemoteSettings from "../pages/RemoteSettings.vue";

export function createRemoteRouter(basePath = "/remote") {
  return createRouter({
    history: createWebHistory(basePath),
    routes: [
      {
        path: "/",
        name: "RemoteHome",
        component: RemoteHome,
      },
      {
        path: "/users",
        name: "RemoteUsers",
        component: RemoteUsers,
      },
      {
        path: "/settings",
        name: "RemoteSettings",
        component: RemoteSettings,
      },
    ],
  });
}
