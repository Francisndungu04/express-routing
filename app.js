// app.js
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware to check if current time is within working hours (Mon–Fri, 9–17)
function workingHoursMiddleware(req, res, next) {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const hour = now.getHours();

  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    next();
  } else {
    res.send(
      "<h1>⛔ Sorry, the website is only available during working hours (Mon–Fri, 9AM–5PM)</h1>"
    );
  }
}

// Apply middleware
app.use(workingHoursMiddleware);

// Serve static files (CSS)
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "home.html"));
});

app.get("/services", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "services.html"));
});

app.get("/contact", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "contact.html"));
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
