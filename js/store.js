/* Client-side store: users, cart, wishlist, orders, reviews, books (localStorage).
   Mirrors the Flask REST API so the same UI works in preview and with the backend. */
const Store = (() => {
  const KEY = "bookheaven_v1";

  function load() {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
    const initial = {
      books: JSON.parse(JSON.stringify(BOOKS_SEED)),
      users: [{ id: 1, name: "Admin", email: "admin@bookheaven.com", password: "admin123", role: "admin" }],
      session: null,
      cart: [],
      wishlist: [],
      orders: [],
      reviews: JSON.parse(JSON.stringify(REVIEWS_SEED)),
      subscribers: []
    };
    save(initial);
    return initial;
  }
  function save(d) { localStorage.setItem(KEY, JSON.stringify(d)); }
  let db = load();
  const commit = () => save(db);

  return {
    // Books
    getBooks: () => db.books,
    getBook: (id) => db.books.find(b => b.id === Number(id)),
    saveBook(book) {
      if (book.id) {
        const i = db.books.findIndex(b => b.id === Number(book.id));
        if (i > -1) db.books[i] = { ...db.books[i], ...book };
      } else {
        book.id = Math.max(0, ...db.books.map(b => b.id)) + 1;
        db.books.push(book);
      }
      commit();
      return book;
    },
    deleteBook(id) { db.books = db.books.filter(b => b.id !== Number(id)); commit(); },
    updateStock(id, delta) {
      const b = this.getBook(id); if (b) { b.stock = Math.max(0, b.stock + delta); commit(); }
    },

    // Auth
    register({ name, email, password }) {
      if (db.users.some(u => u.email === email)) throw new Error("Email already registered");
      const user = { id: Date.now(), name, email, password, role: "customer" };
      db.users.push(user); db.session = user.id; commit();
      return user;
    },
    login(email, password) {
      const u = db.users.find(x => x.email === email && x.password === password);
      if (!u) throw new Error("Invalid email or password");
      db.session = u.id; commit(); return u;
    },
    logout() { db.session = null; commit(); },
    currentUser() { return db.users.find(u => u.id === db.session) || null; },

    // Cart
    getCart: () => db.cart,
    addToCart(bookId, qty = 1) {
      const line = db.cart.find(i => i.bookId === Number(bookId));
      if (line) line.qty += qty; else db.cart.push({ bookId: Number(bookId), qty });
      commit();
    },
    setQty(bookId, qty) {
      const line = db.cart.find(i => i.bookId === Number(bookId));
      if (line) { line.qty = Math.max(1, qty); commit(); }
    },
    removeFromCart(bookId) { db.cart = db.cart.filter(i => i.bookId !== Number(bookId)); commit(); },
    clearCart() { db.cart = []; commit(); },
    cartCount: () => db.cart.reduce((s, i) => s + i.qty, 0),

    // Wishlist
    getWishlist: () => db.wishlist,
    toggleWishlist(bookId) {
      const id = Number(bookId);
      if (db.wishlist.includes(id)) db.wishlist = db.wishlist.filter(x => x !== id);
      else db.wishlist.push(id);
      commit(); return db.wishlist.includes(id);
    },

    // Orders
    getOrders: () => db.orders,
    placeOrder({ customer, items, total, payment }) {
      const order = {
        id: "BH-" + (1000 + db.orders.length + 1),
        date: new Date().toISOString().slice(0, 10),
        customer, items, total, payment,
        status: "placed",
        userId: db.session
      };
      items.forEach(i => this.updateStock(i.bookId, -i.qty));
      db.orders.unshift(order); db.cart = []; commit();
      return order;
    },
    updateOrderStatus(id, status) {
      const o = db.orders.find(x => x.id === id); if (o) { o.status = status; commit(); }
    },
    getUserOrders() {
      const u = this.currentUser(); if (!u) return [];
      return db.orders.filter(o => o.userId === u.id || o.customer.email === u.email);
    },

    // Reviews
    getReviews: (bookId) => db.reviews.filter(r => r.bookId === Number(bookId)),
    addReview({ bookId, rating, comment }) {
      const u = this.currentUser();
      const r = { id: Date.now(), bookId: Number(bookId), user: u ? u.name : "Guest", rating: Number(rating), comment, date: new Date().toISOString().slice(0, 10) };
      db.reviews.unshift(r);
      const book = this.getBook(bookId);
      if (book) {
        const all = db.reviews.filter(x => x.bookId === book.id);
        book.rating = Math.round((all.reduce((s, x) => s + x.rating, 0) / all.length) * 10) / 10;
        book.reviews = all.length;
      }
      commit(); return r;
    },

    // Newsletter
    subscribe(email) {
      if (!db.subscribers.includes(email)) db.subscribers.push(email);
      commit();
    },

    // Reset (for demo)
    reset() { localStorage.removeItem(KEY); db = load(); }
  };
})();