const express = require("express");
const app = express();

// Serve your webpack bundle as static
app.use(express.static("dist"));

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/dist/index.html");
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});