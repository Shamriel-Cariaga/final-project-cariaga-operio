
const SHELF_STORAGE_KEY = "bookverse_shelf";

const booksData = [
  // FICTION (4 BOOKS)
  {
    id: 1,
    title: "Around the World in Eighty Days",
    author: "Jules Verne",
    category: "Fiction",
    year: 1872,
    cover: "images/aroundtheworld.jpg",
    isFeatured: true,
    bookStatus: "Finished",
    summary: "Phileas Fogg makes a wager that he can travel around the world in just 80 days. Together with his loyal servant Passepartout, he faces unexpected challenges during his journey."
  },
  {
    id: 2,
<<<<<<< HEAD
    title: "Frankenstein",
    author: "Mary Shelley",
    category: "Sci-Fi & Horror",
    year: 1818,
    cover: "images/Frankenstein.jpg",
    isFeatured: true,
    summary: "A young scientist creates a sapient creature in an unorthodox experiment, leading to tragic consequences."
  },
  {
    id: 3,
=======
>>>>>>> 73be762 (Adding more books, book details and booke covers)
    title: "The Little Prince",
    author: "Antoine de Saint-Exupéry",
    category: "Fiction",
    year: 1943,
    cover: "images/littleprince.jpg",
    isFeatured: true,
    bookStatus: "Finished",
    summary: "A pilot stranded in the desert meets a young prince from another planet. Through their conversations, the prince shares lessons about friendship, love, and life."
  },
  {
    id: 3,
    title: "The Will of the Many",
    author: "James Islington",
    category: "Fiction",
    year: 2023,
    cover: "images/willofthemany.jpg",
    isFeatured: false,
    bookStatus: "Ongoing",
    summary: "Vis Telimus enters an elite academy in a powerful empire where people give their strength to those above them. He hides his true identity while uncovering dangerous secrets."
  },
  {
    id: 4,
<<<<<<< HEAD
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    category: "Fantasy",
    year: 1937,
    cover: "images/thehobbit.jpg",
=======
    title: "Red Rising",
    author: "Pierce Brown",
    category: "Fiction",
    year: 2014,
    cover: "images/redrising.jpg",
>>>>>>> 73be762 (Adding more books, book details and booke covers)
    isFeatured: true,
    bookStatus: "Ongoing",
    summary: "Darrow is a young miner living on Mars who discovers that his society is built on lies. After losing someone he loves, he enters the ruling class to fight for a better future."
  },

  // FANTASY (3 BOOKS)
  {
    id: 5,
    title: "A Court of Thorns and Roses",
    author: "Sarah J. Maas",
    category: "Fantasy",
    year: 2015,
    cover: "images/acotar.jpg",
    isFeatured: false,
    bookStatus: "Ongoing",
    summary: "Feyre kills a wolf in the forest and is taken to a magical land as punishment. There, she discovers a world filled with powerful faeries, secrets, and unexpected feelings."
  },
  {
    id: 6,
    title: "Quicksilver",
    author: "Callie Hart",
    category: "Fantasy",
    year: 2024,
    cover: "images/quicksilver.jpg",
    isFeatured: false,
    bookStatus: "Ongoing",
    summary: "Saeris lives in a dangerous desert kingdom where she has learned to survive by stealing. Her life changes when she discovers a mysterious power that connects her to another world."
  },
  {
    id: 7,
    title: "Fourth Wing",
    author: "Rebecca Yarros",
    category: "Fantasy",
    year: 2023,
    cover: "images/fourthwing.jpg",
    isFeatured: true,
    bookStatus: "Ongoing",
    summary: "Violet Sorrengail is forced to enter a dangerous academy where riders train to bond with dragons. She must survive difficult challenges while discovering secrets about the kingdom."
  },

  // ROMANCE (3 BOOKS)
  {
    id: 8,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    category: "Romance",
    year: 1813,
    cover: "images/pride.jpg",
    isFeatured: false,
    bookStatus: "Finished",
    summary: "Elizabeth Bennet meets the wealthy and proud Mr. Darcy. As they learn more about each other, they face misunderstandings, family expectations, and questions about love."
  },
  {
    id: 9,
    title: "The Fault in Our Stars",
    author: "John Green",
    category: "Romance",
    year: 2012,
    cover: "images/faultinourstars.jpg",
    isFeatured: true,
    bookStatus: "Finished",
    summary: "Hazel Grace and Augustus Waters meet at a support group and develop a close relationship. Together, they experience love, friendship, and the challenges of living with illness."
  },
  {
    id: 10,
    title: "Birth of the Witch",
    author: "Nora Roberts",
    category: "Romance",
    year: 2025,
    cover: "images/birthofthewitch.jpg",
    isFeatured: false,
    bookStatus: "Ongoing",
    summary: "A young woman discovers her connection to an ancient magical family. As she learns about her powers and her family's history, she faces secrets and challenges that could change her future."
  },

  // MYSTERY (3 BOOKS)
  {
    id: 11,
    title: "A Study in Scarlet",
    author: "Arthur Conan Doyle",
    category: "Mystery",
    year: 1887,
    cover: "images/studyinscarlet.jpg",
    isFeatured: false,
    bookStatus: "Finished",
    summary: "Dr. John Watson meets the unusual detective Sherlock Holmes. They work together to investigate a mysterious murder and uncover the truth behind the crime."
  },
  {
    id: 12,
    title: "Murder on the Orient Express",
    author: "Agatha Christie",
    category: "Mystery",
    year: 1934,
    cover: "images/orientexpress.jpg",
    isFeatured: true,
    bookStatus: "Finished",
    summary: "Detective Hercule Poirot is traveling on the Orient Express when a passenger is found murdered. With the train stopped by snow, he must question the passengers and discover the killer."
  },
  {
    id: 13,
    title: "The Tainted Cup",
    author: "Robert Jackson Bennett",
    category: "Mystery",
    year: 2024,
    cover: "images/thetaintedcup.jpg",
    isFeatured: false,
    bookStatus: "Ongoing",
    summary: "Detective Ana Dolabra investigates a strange death involving a powerful official. With the help of her assistant, she uncovers a mystery connected to dangerous secrets and unusual events."
  },

  // HORROR (3 BOOKS)
  {
    id: 14,
    title: "Frankenstein",
    author: "Mary Shelley",
    category: "Horror",
    year: 1818,
    cover: "images/frankenstein.jpg",
    isFeatured: true,
    bookStatus: "Finished",
    summary: "Victor Frankenstein creates a living creature through a scientific experiment. However, his creation faces rejection and loneliness, leading to tragic consequences."
  },
  {
    id: 15,
    title: "Dracula",
    author: "Bram Stoker",
    category: "Horror",
    year: 1897,
    cover: "images/dracula.jpg",
    isFeatured: true,
    bookStatus: "Finished",
    summary: "Jonathan Harker travels to Count Dracula's castle and discovers that his host is hiding a terrifying secret. Soon, Dracula's dark influence reaches England."
  },
  {
    id: 16,
    title: "Gideon the Ninth",
    author: "Tamsyn Muir",
    category: "Horror",
    year: 2019,
    cover: "images/gideontheninth.jpg",
    isFeatured: false,
    bookStatus: "Ongoing",
    summary: "Gideon Nav is drawn into a mysterious challenge involving powerful necromancers and ancient secrets. She must work with her rival Harrowhark to survive a dangerous investigation."
  },

  // EDUCATION (3 BOOKS)
  {
    id: 17,
    title: "The Art of War",
    author: "Sun Tzu",
    category: "Education",
    year: -500,
    cover: "images/artofwar.jpg",
    isFeatured: false,
    bookStatus: "Finished",
    summary: "This ancient book explains strategies for planning, leadership, and decision-making. Its lessons about preparation and understanding opponents can also be applied to everyday challenges."
  },
  {
    id: 18,
    title: "Sapiens: A Brief History of Humankind",
    author: "Yuval Noah Harari",
    category: "Education",
    year: 2011,
    cover: "images/sapiens.jpg",
    isFeatured: true,
    bookStatus: "Finished",
    summary: "The book explores the history of humankind, from early humans to modern society. It explains how culture, science, and cooperation helped shape the world."
  },
  {
    id: 19,
    title: "A Brief History of Time",
    author: "Stephen Hawking",
    category: "Education",
    year: 1988,
    cover: "images/briefhistory.jpg",
    isFeatured: false,
    bookStatus: "Finished",
    summary: "Stephen Hawking introduces important ideas about the universe, including black holes, space, time, and the origin of the cosmos in a way general readers can explore."
  },

  // TECHNOLOGY (3 BOOKS)
  {
    id: 20,
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Technology",
    year: 2008,
    cover: "images/cleancode.jpg",
    isFeatured: true,
    bookStatus: "Finished",
    summary: "This book teaches programmers how to write clear, organized, and maintainable code. It discusses naming, functions, formatting, and techniques for improving software quality."
  },
  {
    id: 21,
    title: "Code Complete",
    author: "Steve McConnell",
    category: "Technology",
    year: 1993,
    cover: "images/codecomplete.jpg",
    isFeatured: false,
    bookStatus: "Finished",
    summary: "This book provides practical guidance on software construction. It covers planning, writing, testing, and improving code to help developers build reliable programs."
  },
  {
    id: 22,
    title: "The Innovators",
    author: "Walter Isaacson",
    category: "Technology",
    year: 2014,
    cover: "images/innovators.jpg",
    isFeatured: false,
    bookStatus: "Finished",
    summary: "The book tells the stories of the people who helped create the computer and the internet. It explains how teamwork, creativity, and new ideas shaped modern technology."
  },

  // SELF-DEVELOPMENT (3 BOOKS)
  {
    id: 23,
    title: "The 7 Habits of Highly Effective People",
    author: "Stephen R. Covey",
    category: "Self-Development",
    year: 1989,
    cover: "images/7habits.jpg",
    isFeatured: true,
    bookStatus: "Finished",
    summary: "This book introduces seven habits that can help people improve their personal and professional lives. It focuses on responsibility, setting goals, and building better relationships."
  },
  {
    id: 24,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self-Development",
    year: 2018,
    cover: "images/atomichabits.jpg",
    isFeatured: true,
    bookStatus: "Finished",
    summary: "James Clear explains how small daily actions can lead to major improvements over time. The book provides practical ways to build good habits and break unwanted ones."
  },
  {
    id: 25,
    title: "How to Win Friends and Influence People",
    author: "Dale Carnegie",
    category: "Self-Development",
    year: 1936,
    cover: "images/winfriends.jpg",
    isFeatured: false,
    bookStatus: "Finished",
    summary: "This book shares practical advice on communicating with others, building relationships, and understanding people. It teaches ways to become a better listener and create positive connections."
  }
];
