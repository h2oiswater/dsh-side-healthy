import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const { name } = JSON.parse(await readFile(new URL('./package.json', import.meta.url), 'utf8'))

await build({
  absWorkingDir: fileURLToPath(new URL('.', import.meta.url)),
  entryPoints: ['client.js'],
  outfile: 'dist/client.js',
  bundle: true,
  platform: 'browser',
  target: 'es2022',
  format: 'cjs',
  external: ['react'],
  loader: { '.css': 'text' },
  banner: {
    js: `window.__ModuleLoader__.load({ id: ${JSON.stringify(name)}, factory(require) {\n  const module = { exports: {} };`,
  },
  footer: { js: '  return module.exports;\n} });' },
})
