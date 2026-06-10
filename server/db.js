const { MongoClient } = require("mongodb");
const seedProjects = require("../data/projects.json");

let mongoClient;
let projectCollection;
let localProjects = [...seedProjects];

async function connectDatabase() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.log("MongoDB URI not set. Running with local demo data.");
    return { mode: "local" };
  }

  mongoClient = new MongoClient(uri);
  await mongoClient.connect();

  const dbName = process.env.MONGODB_DB || "portfolio";
  const db = mongoClient.db(dbName);
  projectCollection = db.collection("projects");

  const existingProjects = await projectCollection.countDocuments();
  if (existingProjects === 0) {
    await projectCollection.insertMany(seedProjects);
  }

  console.log(`Connected to MongoDB database "${dbName}".`);
  return { mode: "mongodb" };
}

async function getProjects() {
  if (projectCollection) {
    return projectCollection.find({}).sort({ year: -1, title: 1 }).toArray();
  }

  return [...localProjects].sort((a, b) => {
    if (a.year !== b.year) return b.year.localeCompare(a.year);
    return a.title.localeCompare(b.title);
  });
}

async function createProject(project) {
  const record = {
    title: project.title,
    category: project.category,
    summary: project.summary,
    description: project.description,
    tech: Array.isArray(project.tech)
      ? project.tech
      : String(project.tech || "")
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
    year: project.year,
    status: project.status || "Draft",
    impact: project.impact || "",
    repo: project.repo || "",
    demo: project.demo || "",
    createdAt: new Date()
  };

  if (projectCollection) {
    const result = await projectCollection.insertOne(record);
    return { ...record, _id: result.insertedId };
  }

  const localRecord = { ...record, _id: `local-${Date.now()}` };
  localProjects = [localRecord, ...localProjects];
  return localRecord;
}

async function closeDatabase() {
  if (mongoClient) {
    await mongoClient.close();
  }
}

module.exports = {
  closeDatabase,
  connectDatabase,
  createProject,
  getProjects
};
