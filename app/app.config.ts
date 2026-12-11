export default defineAppConfig({
  // Spec "Przyciski sklepów": the only place with store links. null = not published yet ("Coming soon").
  stores: {
    ios: 'https://apps.apple.com/app/gridlo-app/id6843508183?utm_source=gridlo.app' as string | null,
    android: null as string | null
  }
})
