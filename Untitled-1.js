console.log("Starting server...");

const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send("Name: madhan\nAddress: Hyderabad, India");
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});