## Entry 1: Nov 30, 2026
- **User story:** US1: Homepage layout and shared project setup
- **What I asked:** Asked for help structuring `index.html`, `styles.css`, and `script.js` so my homepage and Shamir's library page could share the same Dark Academia theme and data without Git conflicts.
- **What the AI suggested:** Creating a semantic navbar and hero section in `index.html`, organizing `styles.css` into three sections (Shared, Shaira's, Shamir's), and storing a shared `booksData` array and `SHELF_STORAGE_KEY` in `script.js`.
- **What I changed or rejected, and why:** Placed all files inside the starter folder (`final-project-cariaga-operio`) and aligned the book categories (`Fiction`, `Horror`, `Fantasy`, `Romance`, `Mystery`) with AC2.2.1 so Shamir's filters match every book.
- **How I tested it:** Opened `index.html` in Chrome and verified the navbar links, hero banner, "Explore All Books" button, and Dark Academia color palette rendered properly at both desktop and 375px mobile widths (AC1.3.1 & AC1.3.2).
- **What I learned:** Organizing CSS into team-owned sections and sharing one `localStorage` key prevents merge conflicts when collaborating on GitHub.

## Entry 2: Nov 30, 2026
- **User story:** US1.1 & US1.2: Display featured books and navigate to book details
- **What I asked:** Asked how to dynamically display only the featured books on `index.html` and make each card open the book's detail view.
- **What the AI suggested:** Writing `home.js` using `.filter()` to get books where `isFeatured === true`, `.map()` to render `.book-card` articles into `#featured-books-grid`, and event delegation to redirect clicks to `app.html?bookId=...`.
- **What I changed or rejected, and why:** Added an empty-state check (`featuredBooks.length === 0`) to display `"No featured books available right now."` so AC1.1.2 is also covered alongside AC1.1.1 and AC1.2.1.
- **How I tested it:** Loaded `index.html` in Chrome and confirmed 4 featured book cards appeared with their cover, title, and category (AC1.1.1), and clicking a card navigated to `app.html?bookId=1` (AC1.2.1).
- **What I learned:** Event delegation (`event.target.closest(".book-card")`) lets a single click listener handle multiple dynamically generated cards cleanly.

## Entry 3: Nov 30, 2026
- **User story:** US1.1: Fix broken book cover image paths
- **What I asked:** Showed a screenshot of broken book cover icons on my homepage and shared my `images/` folder containing local `.jpg` book covers.
- **What the AI suggested:** Moving the `images/` folder inside `final-project-cariaga-operio` and updating `booksData` in `script.js` with my 6 real books (`Around the World in Eighty Days`, `Frankenstein`, `The Little Prince`, `The Hobbit`, `Pride and Prejudice`, `A Study in Scarlet`).
- **What I changed or rejected, and why:** Updated `booksData` in `script.js` with my 6 real books and verified the exact capitalization of `Frankenstein.jpg` so the covers load locally and on GitHub Pages without broken links.
- **How I tested it:** Refreshed `index.html` in Chrome and confirmed all 4 featured book covers rendered with no broken image icons.
- **What I learned:** Assets must live inside the Git repository folder and match file names case-sensitively so they work on GitHub Pages.

## Entry 4: Nov 30, 2026
- **User story:** US4.2: Build My Bookshelf page with reading status tabs and empty state
- **What I asked:** Asked how to build `bookshelf.html` and `bookshelf.js` to display books organized by reading status and handle an empty shelf.
- **What the AI suggested:** Creating `bookshelf.html` with status filter tabs (`"Want to Read"`, `"Currently Reading"`, `"Finished"`), a `#shelf-count` header, an `#empty-shelf-msg` card linking to `app.html`, and `bookshelf.js` to filter saved `{ bookId, status }` objects from `localStorage`.
- **What I changed or rejected, and why:** Updated the empty-state message to the exact required wording in AC4.2.2 (`"Your bookshelf is currently empty"`) and styled `.status-tabs`, `.tab-btn`, and `.btn-remove` inside my section of `styles.css`.
- **How I tested it:** Opened `bookshelf.html` with an empty `localStorage` and confirmed `"0 books in Want to Read"`, `"Your bookshelf is currently empty"`, and the `"Browse Book Library"` link displayed across all three tabs (AC4.2.1 & AC4.2.2).
- **What I learned:** Using the HTML `hidden` attribute toggled by filtered array length (`emptyMsg.hidden = filteredItems.length > 0`) cleanly switches between empty and populated UI states per tab.

## Entry 5: Dec 1, 2026
- **User story:** US4.3 & US4.4: Update reading status and remove saved books in localStorage
- **What I asked:** Asked how to let users switch a book's reading status without creating duplicates and how to test `bookshelf.js` before Shamir finishes `app.html`.
- **What the AI suggested:** Adding a `.status-select` dropdown on each bookshelf card to update `item.status` in `localStorage`, and testing by injecting sample `{ bookId, status }` objects via the Chrome DevTools Console.
- **What I changed or rejected, and why:** Used `.map()` to update the matching `bookId`'s status in place so switching tabs moves the book cleanly without duplicates (AC4.3.1), and kept the Remove button (`AC4.4.1`) to filter out deleted items immediately.
- **How I tested it:** Injected sample `{ bookId, status }` entries into `bookverse_shelf` via DevTools Console, switched tabs to verify filtering, changed a book's dropdown status to confirm it moved without duplicating, clicked Remove to verify deletion, and pushed all changes to `feat/home-and-bookshelf`.
- **What I learned:** Storing `{ bookId, status }` objects in `localStorage` with `JSON.stringify()` and `JSON.parse()` lets multiple pages share structured reading progress reliably.