# Acceptance Criteria

### Feature: Featured Books Showcase
US1.1: As a reader, I want to view featured books on the homepage so that I can discover recommended books by popularity.

    - AC1.1.1: Given the user opens the Homepage, when the page finishes loading, then a "Featured Books" section shows recommended books by popularity, with each book's cover, title, and category.
    
    - AC1.1.2: Given no books are marked as featured, when the Homepage finishes loading, then a message shows in place of the featured book cards.
    
US1.2: As a reader, I want to select a featured book so that I can view its details and learn more about it.

    - AC1.2.1: Given the user is looking at the Featured Books section on the Homepage, when the user clicks any featured book card, then the book details view opens for that book.
    
    - AC1.2.2: Given the user selects a featured book, when the book details view opens, then the displayed information matches the selected book.
    
US1.3: As a reader, I want to navigate pages so that I can easily access different sections of the website.

    - AC1.3.1: Given the user is on the Homepage, when the user clicks a navigation link ("Home", "Book Library", or "My Bookshelf"), then the matching page opens.
    
    - AC1.3.2: Given the user views the Homepage on a computer screen or a 375px-wide phone screen, when the page loads and scrolls up and down, then all text, cover images, and navigation links fit inside the screen width without sideways scrolling.


### Feature: Book Library
US2.1: As a reader, I want to browse all available books in the library so that I can explore the available titles.

    - AC2.1.1: Given the user opens the Book Library page, when the page finishes loading, then all available books show in a grid, with each book's cover, title, and category.
    
    - AC2.1.2: Given the Book Library page is open, when a book has missing information, then the book card still displays its available details without showing blank or broken content.
    
US2.2: As a reader, I want to filter books by category so that I can find books that match my interests.

    - AC2.2.1: Given the user is on the Book Library page, when the user picks a category filter ("Fiction", "Fantasy", "Romance", "Mystery", "Horror", "Education", "Technology", or "Self-Development"), then only books in that category stay visible.
    
    - AC2.2.2: Given a category filter is active on the Book Library page, when the user sets the filter back to "All", then all available books show again.
    
US2.3: As a reader, I want to search for books by title so that I can quickly find a specific book.

    - AC2.3.1: Given the user types words into the title search bar on the Book Library page, when the search runs, then only books whose titles have those words (ignoring uppercase and lowercase letters) stay visible.
    
    - AC2.3.2: Given both a category filter and a title search are active on the Book Library page, when the filters run, then only books that match both the chosen category and the searched words stay visible.
    
    - AC2.3.3: Given a title search or category filter matches zero books, when the search runs, then a "No matching books found" message shows instead of an empty grid.


### Feature: View Book Details and Summaries
US3.1: As a reader, I want to view a selected book's details so that I can learn about its content before deciding to read it.

    - AC3.1.1: Given the book details view opens for a selected book, when the view loads, then it shows the book's cover, title, author, category, status, publication year, and summary.
    
    - AC3.1.2: Given a selected book has no summary text, when its details view opens, then "No summary available for this title" shows in place of the summary.
    
US3.2: As a reader, I want to close the book details view so that I can return to the book list.

    - AC3.2.1: Given the book details view is open, when the user clicks the "Close" button, then the details view closes and returns the user to the book list.
    
    - AC3.2.2: Given the user has opened a book's details from a filtered or searched book list, when the user closes the details view, then the previously applied search or category filter remains active.


### Feature: My Bookshelf
US4.1: As a reader, I want to save a book under a reading status so that I can organize the books I want to read, am currently reading, or have finished.

    - AC4.1.1: Given a book's details view is open, when the user clicks "Currently Reading", "Want to Read", or "Finished", then the book is saved to My Bookshelf under that status and a confirmation message shows.
    
    - AC4.1.2: Given a book is already saved under a reading status, when the user selects the same reading status again, then the book remains saved under that status without creating a duplicate.

US4.2: As a reader, I want to view my saved books by reading status so that I can easily keep track of my reading list.

    - AC4.2.1: Given the user opens My Bookshelf, when the user clicks "All", "Currently Reading", "Want to Read", or "Finished", then only books saved under that reading status show.
    
    - AC4.2.2: Given zero books are saved under the chosen reading status (or the bookshelf is empty), when My Bookshelf shows that section, then "Your bookshelf is currently empty" shows along with a clickable link to the Book Library.

US4.3: As a reader, I want to change a saved book's reading status so that I can keep my bookshelf updated as I make progress.

    - AC4.3.1: Given a book is already saved on My Bookshelf, when the user picks a different reading status for that book, then the book moves to the new status and is removed from its old status without making duplicates.
    
    - AC4.3.2: Given a book's reading status is changed, when the user selects the "All" tab, then the book appears in the list with its updated reading status.
    
US4.4: As a reader, I want to remove a saved book from my bookshelf so that I can manage my reading list and remove books I no longer want to keep.
    - AC4.4.1: Given a book is shown on My Bookshelf, when the user clicks the "Remove" button for that book, then the book is deleted from My Bookshelf and disappears from the list right away.
    - AC4.4.2: Given the user removes the last book under a reading status, when the book is removed, then the "Your bookshelf is currently empty" message appears along with a link to the Book Library.
