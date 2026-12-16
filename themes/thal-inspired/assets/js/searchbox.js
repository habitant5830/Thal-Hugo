const searchBox = document.getElementById("searchBox");
const searchResults = document.getElementById("searchResults");

if (searchBox && searchResults) {
  let posts = [];

  fetch("/search-index.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Search index request failed: ${response.status}`);
      }

      return response.json();
    })
    .then((data) => {
      posts = data;
    })
    .catch((error) => {
      console.error("Unable to load search index:", error);
      searchResults.textContent = "Search is temporarily unavailable.";
    });

  searchBox.addEventListener("input", () => {
    const term = searchBox.value.trim().toLowerCase();

    searchResults.replaceChildren();

    if (!term) return;

    const matches = posts.filter(
      (post) =>
        post.title.toLowerCase().includes(term) ||
        post.summary.toLowerCase().includes(term),
    );

    if (matches.length === 0) {
      searchResults.textContent = "No matching posts found.";
      return;
    }

    const fragment = document.createDocumentFragment();

    matches.forEach((post) => {
      const article = document.createElement("article");
      article.className = "grid-items";

      const title = document.createElement("a");
      title.href = post.url;
      title.textContent = post.title;

      const summary = document.createElement("p");
      summary.textContent = post.summary;

      article.append(title, summary);
      fragment.appendChild(article);
    });

    searchResults.appendChild(fragment);
  });
}
