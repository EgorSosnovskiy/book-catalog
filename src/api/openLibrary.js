const OPEN_LIBRARY_SEARCH_URL = 'https://openlibrary.org/search.json'
const OPEN_LIBRARY_COVER_URL = 'https://covers.openlibrary.org/b/id'

const toBook = (doc) => {
  if (!doc.key || !doc.title) {
    return null
  }

  return {
    id: doc.key,
    title: doc.title,
    authors: doc.author_name && doc.author_name.length > 0 ? doc.author_name : ['Unknown author'],
    year: doc.first_publish_year ? String(doc.first_publish_year) : 'Unknown year',
    coverUrl: doc.cover_i ? `${OPEN_LIBRARY_COVER_URL}/${doc.cover_i}-M.jpg` : null,
  }
}

export const searchBooks = async (query) => {
  const url = `${OPEN_LIBRARY_SEARCH_URL}?q=${encodeURIComponent(query)}`
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error('Failed to fetch books.')
  }

  const data = await response.json()
  const docs = data.docs || []

  return docs
    .map(toBook)
    .filter((book) => Boolean(book))
    .slice(0, 10)
}
