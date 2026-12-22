import { html } from 'htm/preact'
import { renderToString } from 'preact-render-to-string'
import { HomeLayout } from '../../layouts/HomeLayout.js'

/**
 * @param {{ pageContext: PageContext }} props
 */
function Page({ pageContext }) {
  return html`
    <${HomeLayout} pageContext=${pageContext}>
      <h1>About</h1>
      <p>
        <code class="code">SSR demo</code>
      </p>
    </${HomeLayout}>
  `
}

// Server render helper (*.page.js is SSR-only and never loaded in the browser)
/**
 * @param {PageContext} pageContext
 */
function pageToHtml(pageContext) {
  return renderToString(html`<${Page} pageContext=${pageContext} />`)
}

export { pageToHtml }
