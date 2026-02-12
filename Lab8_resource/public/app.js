async function loadBooks(search = "") {
  const bookList = document.getElementById("book-list");
  if (!bookList) return;

  try {
    // 1. Fetch books (with optional search query)
    const url = search ? `/books?search=${encodeURIComponent(search)}` : "/books";
    const response = await fetch(url);
    
    if (!response.ok) throw new Error("Failed to fetch books");
    
    const books = await response.json();

    // 2. Clear current list
    bookList.innerHTML = "";

    // 3. Render books
    books.forEach((book) => {
      const div = document.createElement("div");
      div.className = "book-item";

      const text = document.createElement("span");
      text.textContent = `${book.bookNo}: ${book.bookName} `;

      // 4. Delete Button Logic
      const deleteButton = document.createElement("button");
      deleteButton.textContent = "Delete";
      deleteButton.onclick = async () => {
        const delResponse = await fetch(`/books/${book.bookNo}`, { method: "DELETE" });
        if (delResponse.ok) {
          loadBooks(search); // Refresh list with current search context
        }
      };

      div.appendChild(text);
      div.appendChild(deleteButton);
      bookList.appendChild(div);
    });
  } catch (error) {
    console.error("Error:", error.message);
    bookList.innerHTML = "<p>Error loading books.</p>";
  }
}

// Initialization
window.addEventListener("DOMContentLoaded", () => {
  loadBooks();

  const searchForm = document.getElementById("search-form");
  if (searchForm) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const searchValue = document.getElementById("search-input").value.trim();
      loadBooks(searchValue);
    });
  }
});
