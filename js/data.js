/* Demo catalog used by the static preview. The Flask API replaces this with database data. */
const BOOKS_SEED = [
  { id: 1, title: "The Silent Library", author: "Elena Marsh", authorId: 1, category: "Mystery", price: 18.99, rating: 4.8, reviews: 214, stock: 24, year: 2023, isbn: "978-0-1234-0001", featured: true, bestseller: true, isNew: false, cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&q=80", description: "A rare-book curator discovers a hidden ledger that reveals a century of secrets buried beneath an old English library. Atmospheric, tense and beautifully written." },
  { id: 2, title: "Lantern Over the Sea", author: "Julian Hart", authorId: 2, category: "Fiction", price: 16.50, rating: 4.6, reviews: 158, stock: 40, year: 2024, isbn: "978-0-1234-0002", featured: true, bestseller: true, isNew: true, cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&q=80", description: "Two estranged siblings return to a coastal village to restore their grandfather's lighthouse, and find that the light still holds the family's unspoken truths." },
  { id: 3, title: "Atlas of Forgotten Cities", author: "Mira Okafor", authorId: 3, category: "History", price: 29.00, rating: 4.9, reviews: 97, stock: 12, year: 2022, isbn: "978-0-1234-0003", featured: true, bestseller: false, isNew: false, cover: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=600&q=80", description: "A richly illustrated journey through twelve lost cities, from desert trade hubs to river capitals swallowed by time." },
  { id: 5, title: "Beyond the Event Horizon", author: "Dr. Ishani Rao", authorId: 5, category: "Science", price: 22.40, rating: 4.7, reviews: 189, stock: 18, year: 2021, isbn: "978-0-1234-0005", featured: true, bestseller: false, isNew: false, cover: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600&q=80", description: "An accessible tour of black holes, spacetime and the quest to see the unseeable, written by a leading astrophysicist." },
  { id: 6, title: "The Garden Keeper", author: "Helena Brooks", authorId: 6, category: "Fiction", price: 15.75, rating: 4.5, reviews: 122, stock: 33, year: 2023, isbn: "978-0-1234-0006", featured: false, bestseller: false, isNew: false, cover: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600&q=80", description: "A widowed botanist tends a forgotten walled garden and slowly reconnects with a community she had long shut out." },
  { id: 7, title: "Startup Storytelling", author: "Noah Lindqvist", authorId: 7, category: "Business", price: 24.90, rating: 4.4, reviews: 76, stock: 27, year: 2024, isbn: "978-0-1234-0007", featured: false, bestseller: false, isNew: true, cover: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80", description: "Practical frameworks for founders who want their product, pitch and team to tell one compelling story." },
  { id: 8, title: "Little Dragons Sleep Late", author: "Chloe Bennett", authorId: 8, category: "Children", price: 9.99, rating: 4.9, reviews: 410, stock: 80, year: 2023, isbn: "978-0-1234-0008", featured: true, bestseller: true, isNew: false, cover: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=600&q=80", description: "A bedtime adventure about a young dragon who refuses to sleep, with gorgeous illustrations and a gentle, sleepy rhythm." },
  { id: 9, title: "Mindful Mornings", author: "Sana Iqbal", authorId: 9, category: "Self-Help", price: 13.60, rating: 4.2, reviews: 240, stock: 61, year: 2022, isbn: "978-0-1234-0009", featured: false, bestseller: true, isNew: false, cover: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=600&q=80", description: "Simple, science-backed rituals to start every day with clarity, calm and intention." },
  { id: 10, title: "Recipes from the Hillside Kitchen", author: "Tomas Ferreira", authorId: 10, category: "Cooking", price: 26.30, rating: 4.6, reviews: 133, stock: 15, year: 2024, isbn: "978-0-1234-0010", featured: false, bestseller: false, isNew: true, cover: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80", description: "Seasonal, soulful dishes from a family kitchen in the mountains, with stories from every table." },
  { id: 11, title: "The Last Cartographer", author: "Elena Marsh", authorId: 1, category: "Mystery", price: 17.40, rating: 4.5, reviews: 88, stock: 22, year: 2020, isbn: "978-0-1234-0011", featured: false, bestseller: false, isNew: false, cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&q=80", description: "A map-maker's disappearance sets off a race across three continents in this slow-burning literary mystery." },
  { id: 12, title: "Waves of Stone", author: "Mira Okafor", authorId: 3, category: "History", price: 31.50, rating: 4.7, reviews: 64, stock: 9, year: 2021, isbn: "978-0-1234-0012", featured: false, bestseller: false, isNew: false, cover: "https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=600&q=80", description: "How ancient coastal builders shaped the Mediterranean world, told through archaeology and vivid storytelling." }
];

const CATEGORIES = [
  { name: "Fiction", icon: "📖" },
  { name: "Mystery", icon: "🔍" },
  { name: "Science", icon: "🔭" },
  { name: "History", icon: "🏛️" },
  { name: "Business", icon: "💼" },
  { name: "Children", icon: "🧸" },
  { name: "Self-Help", icon: "🌿" },
  { name: "Cooking", icon: "🍲" }
];

const AUTHORS = [
  { id: 1, name: "Elena Marsh", bio: "Award-winning mystery writer known for slow-burn literary thrillers set in forgotten libraries and archives.", photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80" },
  { id: 2, name: "Julian Hart", bio: "Coastal fiction author exploring family, memory and the quiet courage of ordinary lives.", photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80" },
  { id: 3, name: "Mira Okafor", bio: "Historian and illustrator who brings lost civilizations back to life with maps and stories.", photo: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&q=80" },
  { id: 4, name: "Rafael Costa", bio: "Software engineer and writer exploring technology, ideas and the stories behind them.", photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&q=80" },
  { id: 5, name: "Dr. Ishani Rao", bio: "Astrophysicist making the universe's strangest ideas accessible to curious readers.", photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&q=80" }
];

const REVIEWS_SEED = [
  { id: 1, bookId: 1, user: "Amara K.", rating: 5, comment: "Impossible to put down. The atmosphere is incredible.", date: "2025-02-11" },
  { id: 2, bookId: 1, user: "Daniel R.", rating: 4, comment: "A clever plot with a satisfying ending.", date: "2025-03-02" },
  { id: 3, bookId: 2, user: "Priya S.", rating: 5, comment: "Heartfelt and beautifully paced.", date: "2025-01-19" }
];