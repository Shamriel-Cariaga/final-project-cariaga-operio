document.addEventListener("DOMContentLoaded", () => {
  const featuredGrid = document.getElementById("featured-books-grid");
  if (!featuredGrid || typeof booksData === "undefined") return;

  const featuredBooks = booksData.filter((book) => book.isFeatured);

  if (featuredBooks.length === 0) {
    featuredGrid.innerHTML = `<p class="empty-state">No featured books available right now.</p>`;
    return;
  }

  featuredGrid.innerHTML = featuredBooks
    .map(
      (book) => `
      <article class="book-card" data-id="${book.id}" tabindex="0" role="button" aria-label="View details for ${book.title}">
        <img src="${book.cover}" alt="${book.title} cover">
        <div class="book-card-body">
          <span class="book-category">${book.category}</span>
          <h3>${book.title}</h3>
        </div>
      </article>
    `
    )
    .join("");

  featuredGrid.addEventListener("click", (event) => {
    const card = event.target.closest(".book-card");
    if (card) {
      window.location.href = `app.html?bookId=${card.dataset.id}`;
    }
  });
});