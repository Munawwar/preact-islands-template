import { stringify } from 'html-safe-json'
import getPage from '../../getPage.js'
import { publicURLPath } from '../../paths.js'

/**
 * @param {import('fastify').FastifyRequest} req
 * @param {import('fastify').FastifyReply} reply
 */
export default async (req, reply) => {
  const {
    js,
    preloadJs,
    css,
    exports: { pageToHtml },
    liveReloadScript,
    importMaps,
  } = await getPage('about', req.hostname)

  const { pathname } = new URL(req.url, 'http://localhost:80')
  const pageContext = { urlPathname: pathname, publicURLPath }
  const pageHtml = pageToHtml(pageContext)
  const html = /* html */ `
    <!DOCTYPE html>
    <html>
      <head>
        ${importMaps}
        <link rel="stylesheet" href="${css}">
        ${preloadJs.map((js) => /* html */ `<link rel="modulepreload" href="${js}">`).join('\n')}
        <script>window.pageContext=${stringify(pageContext)};</script>
        ${js ? /* html */ `<script type="module" src="${js}"></script>` : ''}
        ${liveReloadScript ? /* html */ `<script src="${liveReloadScript}"></script>` : ''}
      </head>
      <body>
        ${pageHtml}
      </body>
    </html>
  `

  reply.headers({ 'Content-Type': 'text/html' })
  reply.send(html)
}
