document.addEventListener("DOMContentLoaded", () => {
  const shelfGrid = document.getElementById("bookshelf-grid");
  const emptyMsg = document.getElementById("empty-shelf-msg");
  const countText = document.getElementById("shelf-count");
  const tabButtons = document.querySelectorAll(".tab-btn");
  const modal = document.getElementById("book-details-modal");
  const detailsContent = document.getElementById("book-details-content");
  const closeDetailsButton = document.getElementById("close-details");

  if (!shelfGrid || typeof booksData === "undefined") return;

  let activeStatus = "All";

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

  const renderShelf = () => {
    const shelfItems = getShelfItems();
    const filteredItems = activeStatus === "All"
      ? shelfItems
      : shelfItems.filter((item) => item.status === activeStatus);

    countText.textContent =
      `${filteredItems.length} ${filteredItems.length === 1 ? "book" : "books"} ${
        activeStatus === "All" ? "saved" : `in ${activeStatus}`
      }`;

    emptyMsg.hidden = filteredItems.length > 0;
    shelfGrid.innerHTML = filteredItems.map((item) => {
      const book = booksData.find((b) => b.id === item.bookId);
      if (!book) return "";

      return `
        <article class="book-card" data-id="${book.id}">
          ${book.cover
            ? `<img src="${book.cover}" alt="${book.title || "Book"} cover"
                 onerror="this.hidden=true">`
            : ""}
          <div class="book-card-body">
            <span class="book-category">${book.category || "Category not available"}</span>
            <h3>${book.title || "Title not available"}</h3>
            <p class="book-author">${book.author || "Author not available"}</p>
            <p class="shelf-reading-status">Status: ${item.status}</p>
            <label class="visually-hidden" for="status-${book.id}">Change reading status for ${book.title}</label>
            <select class="status-select" id="status-${book.id}" data-book-id="${book.id}">
              <option value="Want to Read" ${item.status === "Want to Read" ? "selected" : ""}>Want to Read</option>
              <option value="Currently Reading" ${item.status === "Currently Reading" ? "selected" : ""}>Currently Reading</option>
              <option value="Finished" ${item.status === "Finished" ? "selected" : ""}>Finished</option>
            </select>
            <button type="button" class="btn-remove" data-remove-id="${book.id}">Remove</button>
          </div>
        </article>
      `;
    }).join("");
  };

  const openBookDetails = (bookId) => {
  const book = booksData.find((item) => item.id === Number(bookId));
  if (!book) return;

  const shelfItem = getShelfItems().find(
    (item) => item.bookId === book.id
  );

  detailsContent.innerHTML = `
    <div class="book-details-layout">
      ${book.cover
        ? `<img class="details-cover" src="${book.cover}" alt="${book.title} cover">`
        : ""}

      <div class="book-details-info">
        <span class="book-category">${book.category || "Category not available"}</span>
        <h2 id="details-title">${book.title || "Title not available"}</h2>
        <p><strong>Author:</strong> ${book.author || "Author not available"}</p>
        <p><strong>Category:</strong> ${book.category || "Category not available"}</p>
        <p><strong>Publication Year:</strong> ${book.year ?? "Year not available"}</p>
        <p><strong>Book Status:</strong> ${book.bookStatus || "Status not available"}</p>
        <p><strong>Reading Status:</strong> ${shelfItem?.status || "Not saved"}</p>
        <div class="details-summary">
          <h3>Summary</h3>
          <p>${book.summary || "No summary available for this title"}</p>
        </div>
      </div>
    </div>
  `;

  modal.hidden = false;
  document.body.classList.add("modal-open");
  closeDetailsButton.focus();
};

const closeBookDetails = () => {
  modal.hidden = true;
  document.body.classList.remove("modal-open");
};

closeDetailsButton.addEventListener("click", closeBookDetails);

modal.addEventListener("click", (event) => {
  if (event.target === modal) closeBookDetails();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) closeBookDetails();
});

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      tabButtons.forEach((tab) => tab.classList.remove("active"));
      button.classList.add("active");
      activeStatus = button.dataset.status;
      renderShelf();
    });
  });

  shelfGrid.addEventListener("change", (event) => {
    const select = event.target.closest(".status-select");
    if (!select) return;

    const bookId = Number(select.dataset.bookId);
    const newStatus = select.value;
    const updatedItems = getShelfItems().map((item) =>
      item.bookId === bookId ? { ...item, status: newStatus } : item
    );

    saveShelfItems(updatedItems);
    renderShelf();
  });

  shelfGrid.addEventListener("click", (event) => {
    if (event.target.closest(".status-select")) return;
    const removeButton = event.target.closest(".btn-remove");
    if (removeButton) {
      const idToRemove = Number(removeButton.dataset.removeId);
      const updatedItems = getShelfItems().filter((item) => item.bookId !== idToRemove);
      saveShelfItems(updatedItems);
      renderShelf();
      return;
    }

    const card = event.target.closest(".book-card");
    if (card) {
      openBookDetails(card.dataset.id);
    }
  });

  renderShelf();
});
