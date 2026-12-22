import path from 'node:path'
import fs from 'node:fs'
import { stringify } from 'html-safe-json'
import { publicDirectory, publicURLPath, importMapFile } from './paths.js'

const isProduction = process.env.NODE_ENV === 'production'
const preloadSpecifiers = ['preact', 'preact/hooks', 'htm', 'htm/preact']

function readImportMap() {
  return JSON.parse(fs.readFileSync(importMapFile, 'utf-8'))
}

const cachedImportMap = isProduction ? readImportMap() : null

/**
 * @param {string} pageName
 * @param {string} hostname
 */
async function getPage(pageName, hostname) {
  const islandJSFile = path.resolve(publicDirectory, `pages/${pageName}/${pageName}.islands.js`)
  const pageEntryFile = path.resolve(publicDirectory, `pages/${pageName}/${pageName}.page.js`)
  const cssFile = `${publicURLPath}/pages/${pageName}/${pageName}.page.css`

  const doesIslandsFileExists = await fs.promises
    .access(islandJSFile, fs.constants.F_OK)
    .then(() => true)
    .catch(() => false)

  const importMap = doesIslandsFileExists ? (cachedImportMap ?? readImportMap()) : null
  const importMaps = importMap
    ? /* html */ `<script type="importmap">${stringify(importMap)}</script>`
    : ''
  const preloadJs = importMap
    ? preloadSpecifiers.map((specifier) => importMap.imports?.[specifier]).filter(Boolean)
    : []
  const exports = await import(pageEntryFile)
  const liveReloadScript = isProduction
    ? undefined
    : `http://${hostname.split(':')[0]}:35731/livereload.js?snipver=1`

  return {
    js: doesIslandsFileExists
      ? `${publicURLPath}/${path.relative(publicDirectory, islandJSFile)}`
      : '',
    preloadJs,
    css: cssFile,
    exports,
    liveReloadScript,
    importMaps,
  }
}

export default getPage
