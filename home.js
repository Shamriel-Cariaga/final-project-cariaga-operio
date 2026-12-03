document.addEventListener("DOMContentLoaded", () => {
  const featuredGrid = document.getElementById("featured-books-grid");
  if (!featuredGrid || typeof booksData === "undefined") return;

  const modal = document.getElementById("book-details-modal");
  const detailsContent = document.getElementById("book-details-content");
  const closeDetailsButton = document.getElementById("close-details");
  const saveConfirmation = document.getElementById("save-confirmation");

  const getShelfItems = () => {
    try {
      return JSON.parse(localStorage.getItem(SHELF_STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  };

  const saveShelfItems = (items) => {
    localStorage.setItem(SHELF_STORAGE_KEY, JSON.stringify(items));
  };

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[character]);
  }

  let currentBookId = null;

  const openBookDetails = (bookId) => {
    const book = booksData.find((item) => String(item.id) === String(bookId));
    if (!book) return;

    currentBookId = book.id;

    const coverHTML = book.cover
      ? `<img class="details-cover" src="${escapeHTML(book.cover)}"
          alt="${escapeHTML(book.title || "Book")} cover"
          onerror="this.hidden=true">`
      : "";

    detailsContent.innerHTML = `
      <div class="book-details-layout">
        ${coverHTML}
        <div class="book-details-info">
          <span class="book-category">${escapeHTML(book.category || "Category not available")}</span>
          <h2 id="details-title">${escapeHTML(book.title || "Title not available")}</h2>
          <p><strong>Author:</strong> ${escapeHTML(book.author || "Author not available")}</p>
          <p><strong>Category:</strong> ${escapeHTML(book.category || "Category not available")}</p>
          <p><strong>Publication Year:</strong> ${escapeHTML(book.year ?? "Year not available")}</p>
          <p><strong>Book Status:</strong> ${escapeHTML(book.bookStatus || "Status not available")}</p>
          <p><strong>Reading Status:</strong> ${escapeHTML(
            getShelfItems().find((item) => item.bookId === book.id)?.status || "Not saved"
          )}</p>
          <div class="details-summary">
            <h3>Summary</h3>
            <p>${escapeHTML(book.summary || "No summary available for this title")}</p>
          </div>
        </div>
      </div>
    `;

    saveConfirmation.textContent = "";
    modal.hidden = false;
    document.body.classList.add("modal-open");
    closeDetailsButton.focus();
  };

  const closeBookDetails = () => {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    currentBookId = null;
  };

  closeDetailsButton.addEventListener("click", closeBookDetails);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeBookDetails();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeBookDetails();
  });

  modal.querySelectorAll("[data-save-status]").forEach((button) => {
    button.addEventListener("click", () => {
      if (currentBookId === null) return;

      const book = booksData.find((item) => item.id === currentBookId);
      const newStatus = button.dataset.saveStatus;
      const shelfItems = getShelfItems();

      const existingIndex = shelfItems.findIndex(
        (item) => item.bookId === currentBookId
      );

      if (existingIndex >= 0) {
        shelfItems[existingIndex].status = newStatus;
      } else {
        shelfItems.push({ bookId: currentBookId, status: newStatus });
      }

      saveShelfItems(shelfItems);
      openBookDetails(currentBookId);
      saveConfirmation.textContent = `"${book.title}" saved as ${newStatus}.`;
    });
  });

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
      openBookDetails(card.dataset.id);
    }
  });

  featuredGrid.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;

    const card = event.target.closest(".book-card");
    if (!card) return;

    event.preventDefault();
    openBookDetails(card.dataset.id);
  });
});