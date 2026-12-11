/* Homepage rendering: featured, bestsellers, new arrivals, categories, newsletter. */
(function () {
  const books = Store.getBooks();

  function fill(id, list) {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = "";
    list.forEach((b, i) => el.appendChild(UI.bookCard(b, i)));
  }

  fill("featuredGrid", books.filter(b => b.featured).slice(0, 4));
  fill("bestsellerGrid", books.filter(b => b.bestseller).slice(0, 4));
  fill("newGrid", books.filter(b => b.isNew).slice(0, 4));

  const catEl = document.getElementById("categoryGrid");
  if (catEl) {
    catEl.innerHTML = CATEGORIES.map(c => `
      <a class="category-card reveal" href="books.html?category=${encodeURIComponent(c.name)}">
        <span class="icon">${c.icon}</span>
        <h3>${c.name}</h3>
      </a>`).join("");
  }

  const heroForm = document.getElementById("heroSearch");
  if (heroForm) heroForm.addEventListener("submit", e => {
    e.preventDefault();
    const q = document.getElementById("heroSearchInput").value.trim();
    location.href = "books.html" + (q ? "?q=" + encodeURIComponent(q) : "");
  });

  const news = document.getElementById("newsletterForm");
  if (news) news.addEventListener("submit", e => {
    e.preventDefault();
    const email = document.getElementById("newsletterEmail").value.trim();
    Store.subscribe(email);
    document.getElementById("newsletterMsg").textContent = "Thank you! You're now part of the Reader's Circle.";
    news.reset();
    UI.toast("Subscribed successfully");
  });

  UI.initReveal();
})();