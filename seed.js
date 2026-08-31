require("dotenv").config();
const pool = require("./db/pool");

const categories = [
  {
    name: "Guitars",
    description: "Acoustic, electric, and bass guitars for every skill level.",
  },
  {
    name: "Keyboards & Pianos",
    description: "Digital pianos, synthesizers, and MIDI controllers.",
  },
  {
    name: "Drums & Percussion",
    description: "Drum kits, cymbals, and hand percussion instruments.",
  },
  {
    name: "Wind Instruments",
    description: "Saxophones, trumpets, flutes, and clarinets.",
  },
  {
    name: "Studio & Recording Gear",
    description: "Microphones, audio interfaces, and studio monitors.",
  },
];

const items = [
  // Guitars
  { name: "Fender Stratocaster", description: "Classic electric guitar with a bright, versatile tone.", price: 850.00, quantity: 12, image_url: "", category: "Guitars" },
  { name: "Yamaha FG800", description: "Solid-top acoustic guitar, great for beginners and gigging musicians.", price: 230.00, quantity: 20, image_url: "", category: "Guitars" },
  { name: "Ibanez SR300E", description: "4-string electric bass with active pickups.", price: 400.00, quantity: 8, image_url: "", category: "Guitars" },

  // Keyboards & Pianos
  { name: "Yamaha P-125", description: "88-key weighted digital piano.", price: 600.00, quantity: 10, image_url: "", category: "Keyboards & Pianos" },
  { name: "Korg Minilogue", description: "4-voice analog synthesizer.", price: 500.00, quantity: 6, image_url: "", category: "Keyboards & Pianos" },
  { name: "Akai MPK Mini", description: "Compact 25-key MIDI controller.", price: 120.00, quantity: 15, image_url: "", category: "Keyboards & Pianos" },

  // Drums & Percussion
  { name: "Pearl Export 5-Piece Kit", description: "Full acoustic drum kit with hardware.", price: 700.00, quantity: 5, image_url: "", category: "Drums & Percussion" },
  { name: "Meinl HCS Cymbal Pack", description: "Set of 3 beginner-friendly cymbals.", price: 150.00, quantity: 14, image_url: "", category: "Drums & Percussion" },
  { name: "LP Congas", description: "Pair of traditional Latin percussion congas.", price: 320.00, quantity: 7, image_url: "", category: "Drums & Percussion" },

  // Wind Instruments
  { name: "Yamaha YAS-280 Alto Sax", description: "Student-level alto saxophone.", price: 900.00, quantity: 4, image_url: "", category: "Wind Instruments" },
  { name: "Bach TR300 Trumpet", description: "Reliable student trumpet with a rich tone.", price: 550.00, quantity: 9, image_url: "", category: "Wind Instruments" },
  { name: "Pearl Flute PF-500", description: "Open-hole silver-plated flute.", price: 380.00, quantity: 11, image_url: "", category: "Wind Instruments" },

  // Studio & Recording Gear
  { name: "Shure SM58", description: "Industry-standard dynamic vocal microphone.", price: 100.00, quantity: 25, image_url: "", category: "Studio & Recording Gear" },
  { name: "Focusrite Scarlett 2i2", description: "2-input USB audio interface.", price: 170.00, quantity: 13, image_url: "", category: "Studio & Recording Gear" },
  { name: "KRK Rokit 5 Monitors", description: "Pair of 5-inch active studio monitors.", price: 300.00, quantity: 6, image_url: "", category: "Studio & Recording Gear" },
];

async function seed() {
  try {
    console.log("Clearing existing data...");
    await pool.query("DELETE FROM items");
    await pool.query("DELETE FROM categories");
    await pool.query("SELECT setval('categories_id_seq', 1, false)");
    await pool.query("SELECT setval('items_id_seq', 1, false)");

    console.log("Inserting categories...");
    const categoryIdByName = {};

    for (const category of categories) {
      const result = await pool.query(
        `INSERT INTO categories (name, description) VALUES ($1, $2) RETURNING id, name`,
        [category.name, category.description]
      );
      categoryIdByName[result.rows[0].name] = result.rows[0].id;
    }

    console.log("Inserting items...");

    for (const item of items) {
      const categoryId = categoryIdByName[item.category];

      await pool.query(
        `INSERT INTO items (name, description, price, quantity, image_url, category_id)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [item.name, item.description, item.price, item.quantity, item.image_url, categoryId]
      );
    }

    console.log(`Seed complete: ${categories.length} categories, ${items.length} items.`);
  } catch (error) {
    console.error("Seed failed:", error);
  } finally {
    await pool.end();
  }
}

seed();