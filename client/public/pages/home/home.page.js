import { html } from 'htm/preact'
import { renderToString } from 'preact-render-to-string'
import { Island1 } from './home.islands.js'
import { HomeLayout } from '../../layouts/HomeLayout.js'

/**
 * @param {{ pageContext: PageContext }} props
 */
function Page({ pageContext }) {
  return html`
    <${HomeLayout} pageContext=${pageContext}>
      <h1>Welcome</h1>
      This page is:
      <div id="island1">
        <${Island1} pageContext=${pageContext} />
      </div>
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
