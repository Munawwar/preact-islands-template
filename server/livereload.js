import livereload from 'livereload'
import { publicDirectory, root, importMapFile } from './paths.js'

const lrserver = livereload.createServer({
  port: 35731,
  delay: 50,
  usePolling: true, // reload doesn't work reliable on linux/ubuntu (ext4 filesystem even) without this
  exclusions: [/node_modules/],
})
lrserver.watch([publicDirectory, `${root}/server`, importMapFile])
