import express from "express";

const app = express();

// Basic configuration
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));

app.use(express.static("public")); // understood it make accesible to public user test it http://localhost:3000/images/Rolls-Royce_image.png

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

export default app;
