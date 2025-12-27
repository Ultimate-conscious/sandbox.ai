import express from "express";
import Docker from "dockerode";
import { generateUniqueNameForContainer } from "./utils";
import { removeDockerContainer, spawnDockerContainer } from "./docker-utils/docker-ops";


const app = express();
const port = 8080;
app.use(express.json());

export const docker = new Docker();


app.get("/",async (req, res) => {
  res.send("Hello, Dockerode with Express!");
});

app.post("/container", async (req, res) => {
  const uniqueName = generateUniqueNameForContainer();
  const result = await spawnDockerContainer(uniqueName);
  res.send(result);
});

app.delete("/container/:name", async (req, res) => {
  const containerName = req.params.name;
  const result = await removeDockerContainer(containerName);
  res.send(result);
})

app.listen(port, () => {
  console.log(`Listening on port ${port}...`);
});