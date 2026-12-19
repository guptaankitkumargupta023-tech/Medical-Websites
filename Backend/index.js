const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("Medical Website Backend Running...");
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});