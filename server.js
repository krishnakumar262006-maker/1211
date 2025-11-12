// Import express
const express = require("express");
const path = require("path");

// Initialize express app
const app = express();

// Define port (Render or local)
const PORT = process.env.PORT || 3000;

// Serve static files (HTML, CSS, images, etc.)
app.use(express.static(path.join(__dirname)));

// Default route — open home.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "home.html"));
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}/home.html`);
});

