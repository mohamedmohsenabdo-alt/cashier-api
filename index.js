const express = require("express");
const bodyParser = require("body-parser");
const admin = require("firebase-admin");
const path = require("path");

// Load service account key (downloaded from Firebase Console)
const serviceAccount = require(path.join(__dirname, "serviceAccountKey.json"));

// Initialize Firebase Admin SDK
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const app = express();
app.use(bodyParser.json());

// Simple test route
app.get("/", (req, res) => {
  res.send("✅ Cashier API is running");
});

// Route to create a cashier
app.post("/create-cashier", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).send({ error: "Email and password are required" });
  }

  try {
    const user = await admin.auth().createUser({
      email,
      password,
    });

    res.send({ message: "Cashier created successfully", user });
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Cashier API running on http://localhost:${PORT}`);
});
