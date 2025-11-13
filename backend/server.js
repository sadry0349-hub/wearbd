// backend/server.js
import express from "express";
import cors from "cors";
import axios from "axios";

const app = express();
app.use(cors());
app.use(express.json());

// =====================
// ⚙️ BKASH PAYMENT API (Sandbox)
// =====================
app.post("/bkash-payment", async (req, res) => {
  try {
    // Sandbox credentials (replace with your own for real)
    const tokenResponse = await axios.post(
      "https://tokenized.sandbox.bka.sh/v1.2.0-beta/tokenized/checkout/token/grant",
      {
        app_key: "YOUR_APP_KEY",
        app_secret: "YOUR_APP_SECRET",
      },
      {
        headers: {
          username: "YOUR_USERNAME",
          password: "YOUR_PASSWORD",
        },
      }
    );

    const id_token = tokenResponse.data.id_token;

    const paymentResponse = await axios.post(
      "https://tokenized.sandbox.bka.sh/v1.2.0-beta/tokenized/checkout/create",
      {
        amount: "100", // test amount
        currency: "BDT",
        intent: "sale",
        merchantInvoiceNumber: "INV" + Date.now(),
      },
      {
        headers: {
          authorization: id_token,
          "x-app-key": "YOUR_APP_KEY",
        },
      }
    );

    res.json(paymentResponse.data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Bkash payment failed" });
  }
});

// =====================
// ⚙️ NAGAD PAYMENT API (Sandbox)
// =====================
app.post("/nagad-payment", async (req, res) => {
  try {
    res.json({
      message: "Nagad payment simulated (sandbox)",
      status: "success",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Nagad payment failed" });
  }
});

app.listen(5000, () => console.log("✅ Backend running on port 5000"));
