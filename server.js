const express = require("express");
const cors = require("cors");
const workplaces = require("./workplaces");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/workplaces", workplaces);

const PORT = 8000;
app.listen(PORT, () => {
  console.log("Server running on http://localhost:" + PORT);
});
