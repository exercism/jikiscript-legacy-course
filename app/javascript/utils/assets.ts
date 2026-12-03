// The website resolved asset URLs through the Rails asset manifest. Here the
// files sit in public/images/, which is served relative to the page.
export function assetUrl(baseUrl: string): string {
  return `${import.meta.env.BASE_URL}images/${baseUrl}`
}
