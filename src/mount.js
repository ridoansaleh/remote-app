import { createApp } from 'vue'
import App from './App.vue'
import { createRemoteRouter } from './router'

let app = null
let router = null

function normalizeBasePath(basePath) {
  if (!basePath || basePath === '/') {
    return ''
  }

  return basePath.endsWith('/')
    ? basePath.slice(0, -1)
    : basePath
}

function getRemotePath(fullPath, basePath) {
  const normalizedBasePath = normalizeBasePath(basePath)

  if (!normalizedBasePath) {
    return fullPath || '/'
  }

  if (!fullPath.startsWith(normalizedBasePath)) {
    return '/'
  }

  const pathWithoutBase = fullPath.slice(normalizedBasePath.length)

  return pathWithoutBase || '/'
}

export function mount(el, options = {}) {
  const basePath = options.basePath || '/remote'
  const initialPath = options.initialPath || window.location.pathname

  router = createRemoteRouter(basePath)

  app = createApp(App)
  app.use(router)
  app.mount(el)

  router.push(getRemotePath(initialPath, basePath))

  return {
    navigate(fullPath) {
      const remotePath = getRemotePath(fullPath, basePath)

      if (router.currentRoute.value.fullPath !== remotePath) {
        router.push(remotePath)
      }
    },

    unmount() {
      if (app) {
        app.unmount()
        app = null
        router = null
      }
    }
  }
}

export default {
  mount
}