const express = require("express");
const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
    res.send("Hello! zikria @ Docker API is working on AWS Ubuntu.  updata the code of it just test of it");
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running run of it  on port updata the code of it just test of it  ${PORT}`);
});
