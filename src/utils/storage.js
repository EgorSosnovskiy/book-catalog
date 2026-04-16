export const FAVORITES_KEY = 'book-catalog:favorites'
export const THEME_KEY = 'book-catalog:theme'

export const getFavorites = (key) => {
  try {
    const rawData = window.localStorage.getItem(key)
    if (!rawData) {
      return []
    }
    const parsedData = JSON.parse(rawData)
    return Array.isArray(parsedData) ? parsedData : []
  } catch {
    return []
  }
}

export const saveFavorites = (key, favorites) => {
  window.localStorage.setItem(key, JSON.stringify(favorites))
}

export const getTheme = (key) => {
  const storedTheme = window.localStorage.getItem(key)
  return storedTheme === 'dark' ? 'dark' : 'light'
}

export const saveTheme = (key, theme) => {
  window.localStorage.setItem(key, theme)
}
