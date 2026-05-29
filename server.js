const express = require("express");
const cors = require("cors");

const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI("AIzaSyADrl1g0dx01uuoWNx55JFdWMjMQBym2NY");

const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash"
});

app.post("/chat", async (req, res) => {

    try {

        const userMessage = req.body.message;

        const result = await model.generateContent(userMessage);

        const response = result.response;

        const text = await response.text();

        res.json({
            reply: text
        });

    } catch (error) {

        console.log(error);

        res.json({
            reply: error.message
        });

    }

});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});