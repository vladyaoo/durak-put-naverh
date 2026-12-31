// src/vk.ts
new URLSearchParams(location.search).has("vk_app_id") && import("./dist-BrJ4IX4B.js").then(({ default: e }) => e.send("VKWebAppInit")).catch((e) => console.warn("VK initialization failed", e));
