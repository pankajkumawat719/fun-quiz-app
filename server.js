require("dotenv").config();

const express = require("express");
const axios = require("axios");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, "public")));

const TOKEN = process.env.TELEGRAM_TOKEN;
const CHAT_ID = process.env.CHAT_ID;

app.post("/submit", async (req, res) => {
  const { name, answer, message } = req.body;

  const text = `
💖 New Response

👤 Name: ${name}

🟢 Q1: Free time?
➡️ ${answer.q1}

🟢 Q2: Full day free?
➡️ ${answer.q2}

🟢 Q3: Overthinking?
➡️ ${answer.q3}

🟢 Q4: Random smile?
➡️ ${answer.q4}

🟢 Q5: Mood?
➡️ ${answer.q5}

🟢 Q6: Notice detect?
➡️ ${answer.q6}

🟢 Q7: Weekend?
➡️ ${answer.q7}

🟢 Q8: Same time milna?
➡️ ${answer.q8}

💬 Message: ${message}
`;

  try {
    await axios.post(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
      chat_id: CHAT_ID,
      text,
    });

    res.json({ success: true });
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: "Telegram failed" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running on port", PORT));
