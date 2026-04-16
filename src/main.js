import './style.css'
import { searchBooks } from './api/openLibrary.js'
import { createDebounce } from './utils/debounce.js'
import {
  FAVORITES_KEY,
  THEME_KEY,
  getFavorites,
  getTheme,
  saveFavorites,
  saveTheme,
} from './utils/storage.js'
import { renderBookCards, renderFavoriteList } from './components/templates.js'

const app = document.querySelector('#app')

if (!app) {
  throw new Error('App root was not found.')
}

app.innerHTML = `
  <main class="page">
    <header class="page-header">
      <div class="header-top">
        <div class="brand-row">
          <span class="icon-badge brand-badge">
            <span class="brand-icon" aria-hidden="true"></span>
          </span>
          <p class="brand">The Library</p>
        </div>
        <button id="theme-toggle" class="theme-icon-btn" type="button" aria-label="Toggle theme"></button>
      </div>
      <div class="header-divider"></div>
      <h1>Discover Your Next Great Read</h1>
      <p class="subtitle">Search millions of books, build your personal list, and keep track of favorites.</p>
    </header>

    <section class="page-content">
      <section class="controls">
        <div class="search-wrap">
          <label for="search-input" class="sr-only">Search books</label>
          <input id="search-input" class="search-input" type="text" placeholder="Search by title, author, or keyword..." />
        </div>
        <div class="filters-wrap">
          <label for="author-filter" class="sr-only">Filter by author</label>
          <input id="author-filter" class="author-filter" type="text" placeholder="Filter by author..." />
        </div>
      </section>
      <p id="status" class="status">Please enter a query.</p>

      <section class="layout">
        <section class="results-section">
          <div id="results" class="grid"></div>
        </section>
        <aside class="favorites-panel">
          <div class="favorites-header">
            <div class="favorites-title-wrap">
              <span class="icon-badge favorites-badge">
                <span class="favorites-icon" aria-hidden="true"></span>
              </span>
              <div>
                <h2>Favorites</h2>
                <p id="favorites-count" class="favorites-count">0 books saved</p>
              </div>
            </div>
          </div>
          <div class="favorites-divider"></div>
          <ul id="favorites" class="favorites-list"></ul>
        </aside>
      </section>
    </section>

    <div class="footer-divider"></div>
    <footer class="page-footer">Powered by Open Library</footer>
  </main>
`

const searchInput = document.querySelector('#search-input')
const authorFilterInput = document.querySelector('#author-filter')
const statusNode = document.querySelector('#status')
const resultsNode = document.querySelector('#results')
const favoritesNode = document.querySelector('#favorites')
const favoritesCountNode = document.querySelector('#favorites-count')
const themeToggleButton = document.querySelector('#theme-toggle')

if (!searchInput || !authorFilterInput || !statusNode || !resultsNode || !favoritesNode || !favoritesCountNode || !themeToggleButton) {
  throw new Error('Some required elements are missing.')
}

let books = []
let favorites = getFavorites(FAVORITES_KEY)
let currentQuery = ''

const updateStatus = (message) => {
  statusNode.textContent = message
}

const isBookFavorite = (bookId) => favorites.some((book) => book.id === bookId)

const applyTheme = (theme) => {
  document.documentElement.setAttribute('data-theme', theme)
  if (theme === 'dark') {
    themeToggleButton.setAttribute('data-theme-icon', 'sun')
    return
  }
  themeToggleButton.setAttribute('data-theme-icon', 'moon')
}

const syncFavoritesUI = () => {
  favoritesNode.innerHTML = renderFavoriteList(favorites)
  favoritesCountNode.textContent = `${favorites.length} books saved`
}

const filteredBooksByAuthor = () => {
  const authorQuery = authorFilterInput.value.trim().toLowerCase()
  if (!authorQuery) {
    return books
  }
  return books.filter((book) =>
    book.authors.some((author) => author.toLowerCase().includes(authorQuery)),
  )
}

const syncResultsUI = () => {
  const filtered = filteredBooksByAuthor()
  resultsNode.innerHTML = renderBookCards(filtered, isBookFavorite)

  if (!currentQuery) {
    return
  }

  const authorQuery = authorFilterInput.value.trim()
  if (filtered.length === 0 && books.length > 0 && authorQuery) {
    updateStatus('No books match the selected author filter.')
  }
}

const handleAddFavorite = (bookId) => {
  const selectedBook = books.find((book) => book.id === bookId)
  if (!selectedBook || isBookFavorite(bookId)) {
    return
  }
  favorites = [selectedBook, ...favorites]
  saveFavorites(FAVORITES_KEY, favorites)
  syncFavoritesUI()
  syncResultsUI()
}

const handleRemoveFavorite = (bookId) => {
  favorites = favorites.filter((book) => book.id !== bookId)
  saveFavorites(FAVORITES_KEY, favorites)
  syncFavoritesUI()
  syncResultsUI()
}

const handleToggleFavorite = (bookId) => {
  if (isBookFavorite(bookId)) {
    handleRemoveFavorite(bookId)
    return
  }
  handleAddFavorite(bookId)
}

resultsNode.addEventListener('click', (event) => {
  const target = event.target
  if (!(target instanceof HTMLElement)) {
    return
  }

  const button = target.closest('[data-action="toggle-favorite"]')
  if (button instanceof HTMLElement) {
    const id = button.getAttribute('data-id')
    if (id) {
      handleToggleFavorite(id)
    }
  }
})

favoritesNode.addEventListener('click', (event) => {
  const target = event.target
  if (target instanceof HTMLElement && target.matches('[data-action="remove-favorite"]')) {
    const id = target.getAttribute('data-id')
    if (id) {
      handleRemoveFavorite(id)
    }
  }
})

const loadRecommendations = async () => {

  updateStatus('Loading recommendations...')
  
  try {
    const subjects = ['fiction', 'fantasy', 'history', 'romance', 'science_fiction', 'mystery']
    const random = subjects[Math.floor(Math.random() * subjects.length)]

    books = await searchBooks(`subject:${random}`)

    
    syncResultsUI()

    if (books.length === 0) {
      updateStatus('Nothing found.')
      return
    }

    updateStatus('') 
  } catch {
    updateStatus('Failed to load recommendations')
    syncResultsUI([])
  }
}

const runSearch = async () => {
  const query = searchInput.value.trim()
  currentQuery = query

  if (!query) {
    books = []
    syncResultsUI()
    updateStatus('Please enter a query.')
    return
  }

  updateStatus('Loading...')

  try {
    const responseBooks = await searchBooks(query)
    if (currentQuery !== query) {
      return
    }

    books = responseBooks
    syncResultsUI()

    if (books.length === 0) {
      updateStatus('Nothing found.')
      return
    }

    updateStatus(``)
  } catch {
    books = []
    syncResultsUI()
    updateStatus('Network error. Please try again.')
  }
}

const debouncedSearch = createDebounce(runSearch, 450)

searchInput.addEventListener('input', debouncedSearch)
authorFilterInput.addEventListener('input', syncResultsUI)

themeToggleButton.addEventListener('click', () => {
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'light'
  const nextTheme = currentTheme === 'dark' ? 'light' : 'dark'
  applyTheme(nextTheme)
  saveTheme(THEME_KEY, nextTheme)
})

applyTheme(getTheme(THEME_KEY))
syncFavoritesUI()
loadRecommendations()
