export const createDebounce = (callback, delay = 300) => {
  let timeoutId

  return () => {
    if (timeoutId) {
      window.clearTimeout(timeoutId)
    }

    timeoutId = window.setTimeout(() => {
      callback()
    }, delay)
  }
}
