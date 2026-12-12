import { existsSync, readFileSync } from 'node:fs'
import { parseEnv } from 'node:util'
import { resolve } from 'node:path'
import { defineConfig, loadEnv } from 'vite'

// Optional switch for both client rendering and static page generation.
// Remove this config and src/Macha.tsx to always render the regular app.
export default defineConfig(({mode}) => {
  const file = resolve('.env')
  const production = existsSync(file)
    && parseEnv(readFileSync(file, 'utf8')).ENVIRONMENT === 'production'
    && loadEnv(mode, process.cwd(), 'ENVIRONMENT').ENVIRONMENT === 'production'

  if (production) return {}
  return {
    resolve: {
      alias: [{ find: /^\.\/App$/, replacement: resolve('src/Macha.tsx') }]
    }
  }
})
