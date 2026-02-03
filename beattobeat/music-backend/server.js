const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/beattobeat")
  .then(() => console.log("MongoDB connected"));

const appSchema = new mongoose.Schema({
  frontendId: Number,
  name: String,
  category: String,
  icon: String,
  songs: [
    {
      id: Number,
      title: String
    }
  ]
});

const AppModel = mongoose.model("App", appSchema);

const Installed = mongoose.model("Installed", new mongoose.Schema({
  frontendId: Number
}));

const Wishlist = mongoose.model("Wishlist", new mongoose.Schema({
  frontendId: Number
}));

async function seed() {
  if (await AppModel.countDocuments()) return;

  await AppModel.insertMany([
    {
      frontendId: 1,
      name: "Spotify",
      category: "Streaming",
      icon: "https://cdn-icons-png.flaticon.com/512/174/174872.png",
      songs: [
        { id: 1, title: "Blinding Lights" },
        { id: 2, title: "Shape of You" },
        { id: 3, title: "Levitating" }
      ]
    }
  ]);
}

seed();

app.get("/api/apps", async (_, res) => res.json(await AppModel.find()));

app.post("/api/install/:id", async (req, res) => {
  await Installed.create({ frontendId: Number(req.params.id) });
  res.json({ ok: true });
});

app.post("/api/uninstall/:id", async (req, res) => {
  await Installed.deleteOne({ frontendId: Number(req.params.id) });
  res.json({ ok: true });
});

app.get("/api/installed", async (_, res) => {
  res.json((await Installed.find()).map(i => i.frontendId));
});

app.get("/api/wishlist", async (_, res) => {
  res.json((await Wishlist.find()).map(w => w.frontendId));
});

app.post("/api/wishlist/:id", async (req, res) => {
  const id = Number(req.params.id);
  const exists = await Wishlist.findOne({ frontendId: id });
  exists ? await Wishlist.deleteOne({ frontendId: id }) : await Wishlist.create({ frontendId: id });
  res.json({ ok: true });
});

app.listen(5000, () => console.log("Backend running 🚀"));
