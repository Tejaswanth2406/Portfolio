const mountWhenVisible = (elementId, importFeature) => {
  const mountTarget = document.getElementById(elementId)
  if (!mountTarget) return

  let mounted = false

  const mountFeature = async () => {
    if (mounted) return
    mounted = true

    const [{ createApp }, { default: Feature }] = await Promise.all([
      import('vue'),
      importFeature(),
    ])

    createApp(Feature).mount(mountTarget)
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect()
        mountFeature()
      }
    }, { rootMargin: '200px 0px' })

    observer.observe(mountTarget)
  } else {
    mountFeature()
  }
}

mountWhenVisible('project-showcase-app', () => import('./features/projects/ProjectShowcase.vue'))
mountWhenVisible('research-publications-app', () => import('./features/research/ResearchPublications.vue'))
