/* Shared UI helpers: navbar state, theme, toasts, book cards, reveal animations. */
const UI = (() => {
  // Theme
  const savedTheme = localStorage.getItem("bookheaven_theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);

  function setTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    localStorage.setItem("bookheaven_theme", t);
    const btn = document.getElementById("themeToggle");
    if (btn) btn.textContent = t === "dark" ? "☀️" : "🌙";
  }

  function toast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function stars(rating) {
    const full = Math.round(rating);
    return "★".repeat(full) + "☆".repeat(5 - full);
  }

  function money(n) { return "$" + Number(n).toFixed(2); }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  // Book card with 3D tilt, wishlist and quick action
  function bookCard(book, index = 0) {
    const wished = Store.getWishlist().includes(book.id);
    const card = document.createElement("article");
    card.className = "book-card";
    card.style.animationDelay = (index * 0.06) + "s";
    card.innerHTML = `
      ${book.isNew ? '<span class="tag-new">New</span>' : ""}
      <button class="wish-btn ${wished ? "active" : ""}" aria-label="Add to wishlist" data-wish="${book.id}">${wished ? "♥" : "♡"}</button>
      <div class="book-cover-wrap">
        <img class="book-cover" src="${book.cover}" alt="${escapeHtml(book.title)} cover" loading="lazy">
        <div class="book-overlay">
          <a class="btn btn-primary" href="book.html?id=${book.id}">Quick View</a>
        </div>
      </div>
      <div class="book-info">
        <span class="muted">${escapeHtml(book.category)}</span>
        <h3 class="book-title"><a href="book.html?id=${book.id}">${escapeHtml(book.title)}</a></h3>
        <p class="book-author">${escapeHtml(book.author)}</p>
        <div class="book-meta">
          <span class="price">${money(book.price)}</span>
          <span class="stars" title="${book.rating}/5">${stars(book.rating)}</span>
        </div>
      </div>`;
    card.addEventListener("mousemove", e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) translateY(-6px)`;
    });
    card.addEventListener("mouseleave", () => { card.style.transform = ""; });
    card.querySelector("[data-wish]").addEventListener("click", e => {
      e.preventDefault();
      const nowWished = Store.toggleWishlist(book.id);
      e.currentTarget.textContent = nowWished ? "♥" : "♡";
      e.currentTarget.classList.toggle("active", nowWished);
      toast(nowWished ? "Added to wishlist" : "Removed from wishlist");
    });
    return card;
  }

  function addToCart(bookId, qty = 1) {
    const book = Store.getBook(bookId);
    if (!book) return;
    Store.addToCart(bookId, qty);
    updateCartBadge();
    toast(`"${book.title}" added to cart`);
  }

  function updateCartBadge() {
    const badge = document.getElementById("cartCount");
    if (badge) badge.textContent = Store.cartCount();
  }

  function updateAuthNav() {
    const user = Store.currentUser();
    const authLink = document.getElementById("authLink");
    document.querySelectorAll(".nav-only-user").forEach(el => el.style.display = user ? "inline" : "none");
    document.querySelectorAll(".nav-only-admin").forEach(el => el.style.display = user && user.role === "admin" ? "inline" : "none");
    if (authLink) {
      if (user) {
        authLink.textContent = "Logout";
        authLink.href = "#";
        authLink.onclick = e => { e.preventDefault(); Store.logout(); toast("Signed out"); setTimeout(() => location.href = "index.html", 500); };
      } else {
        authLink.textContent = "Login";
        authLink.href = "login.html";
        authLink.onclick = null;
      }
    }
  }

  function markActiveLink() {
    const current = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-links a").forEach(a => {
      if (a.getAttribute("href") === current) a.classList.add("active");
    });
  }

  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { items.forEach(i => i.classList.add("in")); return; }
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    items.forEach(i => io.observe(i));
  }

  function initNav() {
    setTheme(savedTheme);
    const themeBtn = document.getElementById("themeToggle");
    if (themeBtn) themeBtn.addEventListener("click", () => {
      setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
    const toggle = document.getElementById("navToggle");
    const links = document.getElementById("navLinks");
    if (toggle && links) toggle.addEventListener("click", () => links.classList.toggle("open"));
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
      if (navbar) navbar.style.boxShadow = window.scrollY > 10 ? "var(--shadow)" : "none";
    }, { passive: true });
    updateCartBadge();
    updateAuthNav();
    markActiveLink();
    initReveal();
  }

  document.addEventListener("DOMContentLoaded", initNav);

  return { toast, stars, money, escapeHtml, bookCard, addToCart, updateCartBadge, updateAuthNav, initReveal, setTheme };
})();