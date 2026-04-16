const escapeHTML = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')

const coverTemplate = (book) => {
  if (!book.coverUrl) {
    return '<div class="cover-placeholder">No cover</div>'
  }

  return `<img class="cover-image" src="${book.coverUrl}" alt="Cover of ${escapeHTML(book.title)}" loading="lazy" />`
}

const favoriteCoverTemplate = (book) => {
  if (!book.coverUrl) {
    return '<div class="favorite-cover-placeholder">No cover</div>'
  }

  return `<img class="favorite-cover-image" src="${book.coverUrl}" alt="Cover of ${escapeHTML(book.title)}" loading="lazy" />`
}

export const renderBookCards = (books, isBookFavorite) => {
  if (books.length === 0) {
    return '<p class="muted">No books to show.</p>'
  }

  return books
    .map((book) => {
      const authorNames = book.authors.map(escapeHTML).join(', ')
      const isFavorite = isBookFavorite(book.id)
      const favoriteClassName = isFavorite ? 'book-favorite-btn is-active' : 'book-favorite-btn'

      return `
        <article class="book-card">
          <div class="book-cover-wrap">
            ${coverTemplate(book)}
            <button class="${favoriteClassName}" type="button" data-action="toggle-favorite" data-id="${escapeHTML(book.id)}" aria-label="Toggle favorite"></button>
          </div>
          <div class="book-info">
            <h3>${escapeHTML(book.title)}</h3>
            <p class="meta book-author">${authorNames}</p>
            <p class="meta book-year">${escapeHTML(book.year)}</p>
          </div>
        </article>
      `
    })
    .join('')
}

export const renderFavoriteList = (favorites) => {
  if (favorites.length === 0) {
    return '<li class="muted">No favorite books yet.</li>'
  }

  return favorites
    .map((book) => {
      const authorNames = book.authors.map(escapeHTML).join(', ')

      return `
        <li class="favorite-item">
          <div class="favorite-cover-wrap">${favoriteCoverTemplate(book)}</div>
          <div class="favorite-item-info">
            <p class="favorite-title">${escapeHTML(book.title)}</p>
            <p class="meta book-author">${authorNames}</p>
            <p class="meta book-year">${escapeHTML(book.year)}</p>
          </div>
          <button class="remove-btn" type="button" data-action="remove-favorite" data-id="${escapeHTML(book.id)}" aria-label="Remove from favorites"></button>
        </li>
      `
    })
    .join('')
}
