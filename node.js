const express = require("express");
const app = express();
const port = 4000;


function createCounter() {
    let count = 0;

    return function (callback) {
        count++;
        setTimeout(() => {
            callback(count);
        }, 2000);
    };
}

const counter = createCounter();

app.get("/counter", (req, res) => {

    counter(function (value) {
        res.send("Counter value: " + value);
    });

});

app.listen(port, () => {
    console.log("Server running on http://localhost:4000");
});