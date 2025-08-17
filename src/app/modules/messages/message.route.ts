import express from "express";
import Message from "./messages.model";

const router = express.Router();

// Fetch messages between two users
router.get("/", async (req, res) => {
    const { sender, receiver } = req.query;
    if (!sender || !receiver) {
        return res.status(400).json({ message: "Sender and receiver required" });
    }

    const messages = await Message.find({
        $or: [
            { sender, receiver },
            { sender: receiver, receiver: sender },
        ]
    }).sort({ createdAt: 1 });

    res.status(200).json(messages);
});

// Optional: POST message if you want REST API in addition to Socket.io
router.post("/send", async (req, res) => {
    const { sender, receiver, message } = req.body;
    const newMessage = await Message.create({ sender, receiver, message });
    res.status(201).json(newMessage);
});


export const MessageRoutes = router;