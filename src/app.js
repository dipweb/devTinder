const express = require("express");
const { userauth } = require("./utils/auth");
const app = express();
const port = 3000;

app.use("/admin", userauth);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/user", (req, res) => {
  try {
   // res.send("List of users");
    throw new Error("something went wronge")
  } catch (e) {
    res.status(501).send("Something wrong");
  }
});

app.post("/user", (req, res) => {
  res.send("List of users");
});

app.put("/user", (req, res) => {
  res.send("List of users");
});
app.delete("/user", (req, res) => {
  res.send("List of users");
});

app.get("/admin/getUser", (req, res) => {
  res.send("List of users");
});
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
