const express = require("express");
const fs = require("node:fs/promises");
const path = require("node:path");

const app = express();
const PORT = process.env.PORT || 3000;

// Creates an application for the project to run off of.

app.use(express.json());

// Loads the animals from the configurable JSON file into a variable 

let animals = {};

async function loadAnimalData() {
  const filePath = path.join(__dirname, "data", "animals.json");
  const fileContents = await fs.readFile(filePath, "utf8");
  animals = JSON.parse(fileContents);
}


/* 
  Response that sends if the user does not specify an animal.
  Displays the endpoints so the user knows how to use the API. 
*/

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the Animal Welfare API",
    endpoints: {
      allAnimals: "/api/animals",
      singleAnimal: "/api/animals/:animal"
    }
  });
});

// Responds with the different type of animals currently in the API.

app.get("/api/animals", (req, res) => {
  res.json({
    count: Object.keys(animals).length,
    animals: Object.keys(animals)
  });
});

// If the animal the user enters is in the API, replies with information about the animal.

app.get("/api/animals/:animal", (req, res) => {
  const animalName = req.params.animal.toLowerCase();
  const animal = animals[animalName];

  if (!animal) {
    return res.status(404).json({
      error: "Animal not found",
      message: `No welfare data found for '${req.params.animal}'`
    });
  }

  res.json(animal);
});

// In charge of starting the server.

async function startServer() {
  try {
    await loadAnimalData();
    app.listen(PORT, () => {
      console.log('The API is now up and running.');
    });
  } catch (error) {
    console.error("Failed to start server:", error);
  }
}

startServer();