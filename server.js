const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));

// Static Files
app.use(express.static(path.join(__dirname, "public")));

// EJS setup
app.set("view engine", "ejs");

// Home Route
app.get("/", (req, res) => {
    res.render("index");
});

// Form Submit Route
app.post("/submit", (req, res) => {
    const { name, email } = req.body;

    res.render("result", {
        name,
        email
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});