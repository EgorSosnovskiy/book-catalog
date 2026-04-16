(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`https://openlibrary.org/search.json`,t=`https://covers.openlibrary.org/b/id`,n=e=>!e.key||!e.title?null:{id:e.key,title:e.title,authors:e.author_name&&e.author_name.length>0?e.author_name:[`Unknown author`],year:e.first_publish_year?String(e.first_publish_year):`Unknown year`,coverUrl:e.cover_i?`${t}/${e.cover_i}-M.jpg`:null},r=async t=>{let r=`${e}?q=${encodeURIComponent(t)}`,i=await fetch(r);if(!i.ok)throw Error(`Failed to fetch books.`);return((await i.json()).docs||[]).map(n).filter(e=>!!e).slice(0,10)},i=(e,t=300)=>{let n;return()=>{n&&window.clearTimeout(n),n=window.setTimeout(()=>{e()},t)}},a=`book-catalog:favorites`,o=`book-catalog:theme`,s=e=>{try{let t=window.localStorage.getItem(e);if(!t)return[];let n=JSON.parse(t);return Array.isArray(n)?n:[]}catch{return[]}},c=(e,t)=>{window.localStorage.setItem(e,JSON.stringify(t))},l=e=>window.localStorage.getItem(e)===`dark`?`dark`:`light`,u=(e,t)=>{window.localStorage.setItem(e,t)},d=e=>e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#39;`),f=e=>e.coverUrl?`<img class="cover-image" src="${e.coverUrl}" alt="Cover of ${d(e.title)}" loading="lazy" />`:`<div class="cover-placeholder">No cover</div>`,p=e=>e.coverUrl?`<img class="favorite-cover-image" src="${e.coverUrl}" alt="Cover of ${d(e.title)}" loading="lazy" />`:`<div class="favorite-cover-placeholder">No cover</div>`,m=(e,t)=>e.length===0?`<p class="muted">No books to show.</p>`:e.map(e=>{let n=e.authors.map(d).join(`, `),r=t(e.id)?`book-favorite-btn is-active`:`book-favorite-btn`;return`
        <article class="book-card">
          <div class="book-cover-wrap">
            ${f(e)}
            <button class="${r}" type="button" data-action="toggle-favorite" data-id="${d(e.id)}" aria-label="Toggle favorite"></button>
          </div>
          <div class="book-info">
            <h3>${d(e.title)}</h3>
            <p class="meta book-author">${n}</p>
            <p class="meta book-year">${d(e.year)}</p>
          </div>
        </article>
      `}).join(``),h=e=>e.length===0?`<li class="muted">No favorite books yet.</li>`:e.map(e=>{let t=e.authors.map(d).join(`, `);return`
        <li class="favorite-item">
          <div class="favorite-cover-wrap">${p(e)}</div>
          <div class="favorite-item-info">
            <p class="favorite-title">${d(e.title)}</p>
            <p class="meta book-author">${t}</p>
            <p class="meta book-year">${d(e.year)}</p>
          </div>
          <button class="remove-btn" type="button" data-action="remove-favorite" data-id="${d(e.id)}" aria-label="Remove from favorites"></button>
        </li>
      `}).join(``),g=document.querySelector(`#app`);if(!g)throw Error(`App root was not found.`);g.innerHTML=`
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
`;var _=document.querySelector(`#search-input`),v=document.querySelector(`#author-filter`),y=document.querySelector(`#status`),b=document.querySelector(`#results`),x=document.querySelector(`#favorites`),S=document.querySelector(`#favorites-count`),C=document.querySelector(`#theme-toggle`);if(!_||!v||!y||!b||!x||!S||!C)throw Error(`Some required elements are missing.`);var w=[],T=s(a),E=``,D=e=>{y.textContent=e},O=e=>T.some(t=>t.id===e),k=e=>{if(document.documentElement.setAttribute(`data-theme`,e),e===`dark`){C.setAttribute(`data-theme-icon`,`sun`);return}C.setAttribute(`data-theme-icon`,`moon`)},A=()=>{x.innerHTML=h(T),S.textContent=`${T.length} books saved`},j=()=>{let e=v.value.trim().toLowerCase();return e?w.filter(t=>t.authors.some(t=>t.toLowerCase().includes(e))):w},M=()=>{let e=j();if(b.innerHTML=m(e,O),!E)return;let t=v.value.trim();e.length===0&&w.length>0&&t&&D(`No books match the selected author filter.`)},N=e=>{let t=w.find(t=>t.id===e);!t||O(e)||(T=[t,...T],c(a,T),A(),M())},P=e=>{T=T.filter(t=>t.id!==e),c(a,T),A(),M()},F=e=>{if(O(e)){P(e);return}N(e)};b.addEventListener(`click`,e=>{let t=e.target;if(!(t instanceof HTMLElement))return;let n=t.closest(`[data-action="toggle-favorite"]`);if(n instanceof HTMLElement){let e=n.getAttribute(`data-id`);e&&F(e)}}),x.addEventListener(`click`,e=>{let t=e.target;if(t instanceof HTMLElement&&t.matches(`[data-action="remove-favorite"]`)){let e=t.getAttribute(`data-id`);e&&P(e)}});var I=async()=>{D(`Loading recommendations...`);try{let e=[`fiction`,`fantasy`,`history`,`romance`,`science_fiction`,`mystery`],t=e[Math.floor(Math.random()*e.length)];if(w=await r(`subject:${t}`),M(),w.length===0){D(`Nothing found.`);return}D(``)}catch{D(`Failed to load recommendations`),M([])}},L=i(async()=>{let e=_.value.trim();if(E=e,!e){w=[],M(),D(`Please enter a query.`);return}D(`Loading...`);try{let t=await r(e);if(E!==e)return;if(w=t,M(),w.length===0){D(`Nothing found.`);return}D(``)}catch{w=[],M(),D(`Network error. Please try again.`)}},450);_.addEventListener(`input`,L),v.addEventListener(`input`,M),C.addEventListener(`click`,()=>{let e=(document.documentElement.getAttribute(`data-theme`)||`light`)===`dark`?`light`:`dark`;k(e),u(o,e)}),k(l(o)),A(),I();