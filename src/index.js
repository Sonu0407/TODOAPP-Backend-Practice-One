import dotenv from "dotenv";

dotenv.config({
  path: "./.env",
});

console.log("My name is", process.env.name);
