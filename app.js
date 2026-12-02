document.addEventListener("DOMContentLoaded", () => {
  const booksGrid = document.getElementById("library-books-grid");
  const searchInput = document.getElementById("book-search");
  const categoryFilter = document.getElementById("category-filter");
  const emptyMessage = document.getElementById("library-empty-message");
  const resultCount = document.getElementById("library-result-count");

  const modal = document.getElementById("book-details-modal");
  const detailsContent = document.getElementById("book-details-content");
  const closeDetailsButton = document.getElementById("close-details");
  const saveConfirmation = document.getElementById("save-confirmation");

  if (!booksGrid || typeof booksData === "undefined") return;

  // Use the same storage key as My Bookshelf.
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

  const renderBooks = () => {
    const searchWords = searchInput.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value.toLowerCase();

    const filteredBooks = booksData.filter((book) => {
      const titleMatches = (book.title || "").toLowerCase().includes(searchWords);
      const bookCategory = (book.category || "").toLowerCase();

      // "Horror" also matches the existing "Sci-Fi & Horror" book category.
      const categoryMatches =
        selectedCategory === "all" ||
        bookCategory === selectedCategory ||
        (selectedCategory === "horror" && bookCategory.includes("horror"));

      return titleMatches && categoryMatches;
    });

    resultCount.textContent =
      `${filteredBooks.length} ${filteredBooks.length === 1 ? "book" : "books"} found`;

    emptyMessage.hidden = filteredBooks.length !== 0;

    booksGrid.innerHTML = filteredBooks.map((book) => `
      <article class="book-card library-book-card"
        data-book-id="${book.id}"
        tabindex="0"
        role="button"
        aria-label="View details for ${escapeHTML(book.title || "Untitled book")}">
        ${book.cover
          ? `<img src="${escapeHTML(book.cover)}" alt="${escapeHTML(book.title || "Book")} cover"
               onerror="this.hidden=true">`
          : ""}
        <div class="book-card-body">
          <span class="book-category">${escapeHTML(book.category || "Category not available")}</span>
          <h3>${escapeHTML(book.title || "Title not available")}</h3>
        </div>
      </article>
    `).join("");
  };

  // Escape book information before placing it into HTML.
  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[character]);
  }

  const openBookDetails = (bookId) => {
    const book = booksData.find((item) => String(item.id) === String(bookId));
    if (!book) return;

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

    const url = new URL(window.location.href);
    url.searchParams.set("bookId", book.id);
    window.history.replaceState({}, "", url);
  };

  const closeBookDetails = () => {
    modal.hidden = true;
    document.body.classList.remove("modal-open");

    const url = new URL(window.location.href);
    url.searchParams.delete("bookId");
    window.history.replaceState({}, "", url);
  };

  booksGrid.addEventListener("click", (event) => {
    const card = event.target.closest(".library-book-card");
    if (card) openBookDetails(card.dataset.bookId);
  });

  booksGrid.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const card = event.target.closest(".library-book-card");
    if (!card) return;
    event.preventDefault();
    openBookDetails(card.dataset.bookId);
  });

  searchInput.addEventListener("input", renderBooks);
  categoryFilter.addEventListener("change", renderBooks);

  closeDetailsButton.addEventListener("click", closeBookDetails);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeBookDetails();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeBookDetails();
  });

  modal.querySelectorAll("[data-save-status]").forEach((button) => {
    button.addEventListener("click", () => {
      const url = new URL(window.location.href);
      const bookId = Number(url.searchParams.get("bookId"));
      const selectedBook = booksData.find((book) => book.id === bookId);
      if (!selectedBook) return;

      const newStatus = button.dataset.saveStatus;
      const shelfItems = getShelfItems();
      const existingIndex = shelfItems.findIndex((item) => item.bookId === bookId);

      if (existingIndex >= 0) {
        shelfItems[existingIndex].status = newStatus;
      } else {
        shelfItems.push({ bookId, status: newStatus });
      }

      saveShelfItems(shelfItems);
      saveConfirmation.textContent =
        `"${selectedBook.title}" saved as ${newStatus}.`;

      // Refresh the displayed status without closing the details view.
      openBookDetails(bookId);
      saveConfirmation.textContent =
        `"${selectedBook.title}" saved as ${newStatus}.`;
    });
  });

  renderBooks();

  // Open a book automatically when coming from a featured book card
  // or another page using app.html?bookId=BOOK_ID.
  const selectedBookId = new URLSearchParams(window.location.search).get("bookId");
  if (selectedBookId) openBookDetails(selectedBookId);
});
