export async function runViewTransition(update: () => void) {
  const start = document.startViewTransition
  if (!start) {
    update()
    return
  }

  const transition = start.call(document, update)
  await transition.finished.catch(() => undefined)
}
