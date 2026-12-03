# AI Log
<!--
This file is your record of how you worked with AI (Gemini, ChatGPT, or Claude).
Using AI is allowed. Hiding it is not. This log shows your instructor that YOU
reviewed, understood, and made decisions about your code.

WHEN to add an entry:
- Every time you use AI to plan, write, explain, or debug a part of your app.
- Add the entry right after that step works, BEFORE you commit. Don't write it all at the end.

HOW to write an entry:
- Copy the template below and fill it in. Newest entry at the bottom.
- Write in your own words. Short is fine, but be specific.
- "What I changed or rejected" is the most important part. Even small changes count:
  renaming a class, fixing a bug the AI made, simplifying code, or saying no to a suggestion.
- If you used the AI's code exactly as given, write why it was okay and what you checked.

TEMPLATE (copy from here):

## Entry [#]: [Date]
- **User story:** [US# and short title]
- **What I asked:** [Your prompt, or a short summary of it]
- **What the AI suggested:** [1–2 sentences summarizing the AI's answer]
- **What I changed or rejected, and why:** [Your decisions in your own words]
- **How I tested it:** [Which acceptance criteria you checked, and whether each passed]
- **What I learned:** [One new thing you now understand]

EXAMPLE:

## Entry 3: Nov 20, 2026
- **User story:** US1: View today's menu
- **What I asked:** "Show me how to display my menu array as cards on app.html."
- **What the AI suggested:** A forEach loop that builds the cards with innerHTML.
- **What I changed or rejected, and why:** Renamed `.item-card` to `.menu-card` to match
  my CSS. The AI forgot the empty menu case, so I asked for a hint and added a
  "No dishes today yet" message myself.
- **How I tested it:** AC1.1 passed (cards show name, photo, price). AC1.3 passed
  after my fix (empty message shows).
- **What I learned:** forEach runs the same code once for every item in an array.

Minimum of 5 meaningful AI logs.
-->

#Shaira's ai log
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


#SHAMIR'S AI LOG
## Entry 1: December 1, 2026
- **User story:** US1.1-US4.4 - Creating User Stories
- **What I asked:**  I asked the AI to help create a proper user stories given acceptance criteria by my team for our BookVerse website.
- **What the AI suggested:** The AI suggested user stories using the format "As a [type of user], I want to [do something] so that [I get this benefit]" and using simple words.
- **What I changed or rejected, and why:**  I revised some user stories to make them clearer and more specific to the features of our website.
- **How I tested it:** I reviewed each user story to check if it describes one action and it's based on feature.
- **What I learned:** I learned how to write user stories that explain what users want to do and why they need that feature.

## Entry 2: December 1, 2026
- **User story:**  US1.1-US4.4 - Creating Acceptance Criteria
- **What I asked:**  I asked the AI to help add acceptance criteria for each user story that has only 1 acceptance criteria.
- **What the AI suggested:** The AI suggested using the Given-When-Then format and creating criteria based on feature and user story.
- **What I changed or rejected, and why:**  I rejected or revised some suggestions because they repeated existing criteria or did not match.
- **How I tested it:** I reviewed each acceptance criteria to check if theres no repeated existing criteria and matched by the user story and feature.
- **What I learned:** I learned how to make acceptance criteria specific and easy to understand.

## Entry 3: December 1, 2026
- **User story:** US2.1-US2.3 - Book Library (app.html)
- **What I asked:** I asked the AI to help create the HTML structure for the Book Library page of our BookVerse website and matched it to my team structure/design.
- **What the AI suggested:** The AI suggested an HTML layout for displaying books, including the book covers, titles, category filters, and search bar.
- **What I changed or rejected, and why:** I changed the categories given and adjusted the suggested code to match our existing BookVerse design and the features required for our project.
- **How I tested it:** I run the page to check if the book library layout, book cards, category filters, and search bar appeared correctly.
- **What I learned:** I learned the importance of organizing HTML code to make it easier to understand and edit.

## Entry 4: December 1, 2026
- **User story:** US2.1-US2.3 - Book Library (app.js)
- **What I asked:** I asked the AI to help create the JavaScript code for the Book Library page, including the search and category filter functions.
- **What the AI suggested:** The AI suggested using JavaScript to display book information, search for books by title, and filter books based on their categories.
- **What I changed or rejected, and why:** I changed the suggested code in "book-details-layout" default messages to make sure the page displays a message when some book information is missing.
- **How I tested it:** I tested the search bar and category filters to check if they display the correct books based on the user's input and selected category.
- **What I learned:** I learned how JavaScript makes the book library interactive by allowing users to search and filter books.

## Entry 5: December 3, 2026
- **User story:**  US3.1-US3.2 - Book Details (script.js)
- **What I asked:**  I asked the AI to help add more books recommended to put on our BookVerse website.
- **What the AI suggested:** The AI suggested 14 books in Book Library and put 10 featured books.
- **What I changed or rejected, and why:**  I changed it to 25 books in Book Library so the categories have more inside it.
- **How I tested it:** I ran the page and checked if clicking a book displayed the correct details and if the save buttons worked properly.
- **What I learned:** I learned how JavaScript can display the details of a selected book and handle button actions.