function(options) {
  return {
    './pages/index': () => {
      return import('./pages/index')
    }
  }
}