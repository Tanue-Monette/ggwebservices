/** Sets `document.title` and the page `<meta name="description">` (French UI). */
export function setPageMeta(title: string, description: string): void {
  document.title = title

  let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
  if (!meta) {
    meta = document.createElement('meta')
    meta.name = 'description'
    document.head.appendChild(meta)
  }
  meta.content = description
}
