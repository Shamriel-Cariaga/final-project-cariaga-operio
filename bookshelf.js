document.addEventListener("DOMContentLoaded", () => {
  const shelfGrid = document.getElementById("bookshelf-grid");
  const emptyMsg = document.getElementById("empty-shelf-msg");
  const countText = document.getElementById("shelf-count");
  if (!shelfGrid || typeof booksData === "undefined") return;

  const getSavedIds = () => JSON.parse(localStorage.getItem(SHELF_STORAGE_KEY)) || [];

  const renderShelf = () => {
    const savedIds = getSavedIds();
    const savedBooks = booksData.filter((book) => savedIds.includes(book.id));

    countText.textContent = `${savedBooks.length} ${savedBooks.length === 1 ? "book" : "books"} saved`;
    emptyMsg.hidden = savedBooks.length > 0;

    shelfGrid.innerHTML = savedBooks
      .map(
        (book) => `
        <article class="book-card" data-id="${book.id}">
          <img src="${book.cover}" alt="${book.title} cover">
          <div class="book-card-body">
            <span class="book-category">${book.category}</span>
            <h3>${book.title}</h3>
            <p class="book-author">${book.author}</p>
            <button type="button" class="btn-remove" data-remove-id="${book.id}">Remove</button>
          </div>
        </article>
      `
      )
      .join("");
  };

  shelfGrid.addEventListener("click", (event) => {
    const removeBtn = event.target.closest(".btn-remove");
    if (removeBtn) {
      const idToRemove = Number(removeBtn.dataset.removeId);
      const updated = getSavedIds().filter((id) => id !== idToRemove);
      localStorage.setItem(SHELF_STORAGE_KEY, JSON.stringify(updated));
      renderShelf();
      return;
    }

    const card = event.target.closest(".book-card");
    if (card) {
      window.location.href = `app.html?bookId=${card.dataset.id}`;
    }
  });

  renderShelf();
});