import mysql from "mysql2/promise";

async function initDB() {
  const connection = await mysql.createConnection({
    host: "127.0.0.1",
    user: "root",
    password: "your_root_password",
    database: "Test",
    port: 3306,
  });

  try {
    console.log("Initializing Database...");

    // ------------------ TABLES ------------------

    await connection.query(`
      CREATE TABLE IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL UNIQUE,
        stock INT NOT NULL CHECK (stock >= 0),
        price DECIMAL(10,2) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id INT AUTO_INCREMENT PRIMARY KEY,
        customer_email VARCHAR(255) NOT NULL,
        status ENUM('PLACED', 'REJECTED') NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS order_items (
        id INT AUTO_INCREMENT PRIMARY KEY,
        order_id INT NOT NULL,
        product_id INT NOT NULL,
        qty INT NOT NULL CHECK (qty > 0),
        unit_price DECIMAL(10,2) NOT NULL,
        FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
        FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE RESTRICT
      );
    `);

    // ------------------ INDEXES ------------------

    await connection.query(`
      CREATE INDEX IF NOT EXISTS idx_order_items_order_id 
      ON order_items(order_id);
    `).catch(() => {});

    await connection.query(`
      CREATE INDEX IF NOT EXISTS idx_order_items_product_id 
      ON order_items(product_id);
    `).catch(() => {});

    // ------------------ SEEDER ------------------

    const [rows] = await connection.query(
      "SELECT COUNT(*) AS count FROM products"
    );

    if (rows[0].count === 0) {
      console.log("🌱 Seeding products...");

      const products = [
        ["Keyboard", 5, 1500],
        ["Mouse", 10, 800],
        ["Monitor", 2, 12000],
        ["Laptop", 4, 75000],
        ["USB Cable", 25, 300],
        ["Webcam", 8, 2500],
        ["Headphones", 12, 2000],
        ["Microphone", 6, 4500],
        ["SSD 1TB", 7, 6500],
        ["RAM 16GB", 9, 4000],
        ["Router", 5, 3000],
        ["Printer", 3, 9000],
        ["Tablet", 6, 20000],
        ["Power Bank", 15, 1500],
        ["Speaker", 11, 3500],
        ["Chair", 5, 5000],
        ["Desk", 3, 8000],
        ["Graphic Card", 2, 55000],
        ["CPU", 4, 25000],
        ["Cooling Fan", 10, 700]
      ];

      await connection.query(
        "INSERT INTO products (name, stock, price) VALUES ?",
        [products]
      );

      console.log("20 products seeded");
    } else {
      console.log("Products already exist. Skipping seed.");
    }

    console.log("Database Ready");

  } catch (err) {
    console.error("DB Init Error:", err);
  } finally {
    await connection.end();
  }
}

export default initDB;