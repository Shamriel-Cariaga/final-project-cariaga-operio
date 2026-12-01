document.addEventListener("DOMContentLoaded", () => {
  const shelfGrid = document.getElementById("bookshelf-grid");
  const emptyMsg = document.getElementById("empty-shelf-msg");
  const countText = document.getElementById("shelf-count");
  const tabButtons = document.querySelectorAll(".tab-btn");
  if (!shelfGrid || typeof booksData === "undefined") return;

  let activeStatus = "Want to Read";

  const getShelfItems = () => JSON.parse(localStorage.getItem(SHELF_STORAGE_KEY)) || [];
  const saveShelfItems = (items) => localStorage.setItem(SHELF_STORAGE_KEY, JSON.stringify(items));

  const renderShelf = () => {
    const shelfItems = getShelfItems();
    const filteredItems = shelfItems.filter((item) => item.status === activeStatus);

    countText.textContent = `${filteredItems.length} ${filteredItems.length === 1 ? "book" : "books"} in ${activeStatus}`;
    emptyMsg.hidden = filteredItems.length > 0;

    shelfGrid.innerHTML = filteredItems
      .map((item) => {
        const book = booksData.find((b) => b.id === item.bookId);
        if (!book) return "";
        return `
          <article class="book-card" data-id="${book.id}">
            <img src="${book.cover}" alt="${book.title} cover">
            <div class="book-card-body">
              <span class="book-category">${book.category}</span>
              <h3>${book.title}</h3>
              <p class="book-author">${book.author}</p>
              <select class="status-select" data-book-id="${book.id}" aria-label="Change reading status for ${book.title}">
                <option value="Want to Read" ${item.status === "Want to Read" ? "selected" : ""}>Want to Read</option>
                <option value="Currently Reading" ${item.status === "Currently Reading" ? "selected" : ""}>Currently Reading</option>
                <option value="Finished" ${item.status === "Finished" ? "selected" : ""}>Finished</option>
              </select>
              <button type="button" class="btn-remove" data-remove-id="${book.id}">Remove</button>
            </div>
          </article>
        `;
      })
      .join("");
  };

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeStatus = btn.dataset.status;
      renderShelf();
    });
  });

  shelfGrid.addEventListener("change", (event) => {
    const select = event.target.closest(".status-select");
    if (!select) return;
    const bookId = Number(select.dataset.bookId);
    const newStatus = select.value;
    const updated = getShelfItems().map((item) =>
      item.bookId === bookId ? { ...item, status: newStatus } : item
    );
    saveShelfItems(updated);
    renderShelf();
  });

  shelfGrid.addEventListener("click", (event) => {
    if (event.target.closest(".status-select")) return;

    const removeBtn = event.target.closest(".btn-remove");
    if (removeBtn) {
      const idToRemove = Number(removeBtn.dataset.removeId);
      const updated = getShelfItems().filter((item) => item.bookId !== idToRemove);
      saveShelfItems(updated);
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