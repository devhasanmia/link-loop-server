import mongoose from "mongoose";
import app from "./app";
import config from "./app/config";
import { Server as SocketServer } from "socket.io";
import http from "http";
import Message from "./app/modules/messages/messages.model";

const PORT = config.app.port;
let server: ReturnType<typeof app.listen> | null = null;

// Handle uncaught synchronous exceptions
process.on("uncaughtException", (err) => {
    console.error("💥 Uncaught Exception:", err);
    process.exit(1);
});

async function main() {
    try {
        await mongoose.connect(config.database.uri as string);
        console.log("✅ Database connected successfully");

        const httpServer = http.createServer(app);

        // Initialize Socket.io
        const io = new SocketServer(httpServer, {
            cors: { origin: "*" } // আপনার frontend URL ব্যবহার করতে পারেন
        });

        io.on("connection", (socket) => {
            console.log("🔗 User connected:", socket.id);

            socket.on("join", (userId) => {
                socket.join(userId); // Each user joins their own room
            });

            socket.on("send_message", async (data) => {
                const { sender, receiver, message } = data;

                // Save message to DB
                const newMessage = await Message.create({ sender, receiver, message });

                // Emit message to receiver
                io.to(receiver).emit("receive_message", newMessage);
            });

            socket.on("disconnect", () => {
                console.log("❌ User disconnected:", socket.id);
            });
        });

        server = httpServer.listen(PORT, () => {
            console.log(`🚀 Server is running on http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("❌ Failed to start server:", error);
        process.exit(1);
    }
}

// Graceful shutdown
const shutdown = async () => {
    console.log("\n🛑 Shutting down gracefully...");

    try {
        if (server) {
            await new Promise<void>((resolve, reject) => {
                server!.close((err) => {
                    if (err) return reject(err);
                    console.log("🔒 Server closed");
                    resolve();
                });
            });
        }

        await mongoose.disconnect();
        console.log("📦 MongoDB disconnected");

        process.exit(0);
    } catch (err) {
        console.error("❗Error during shutdown", err);
        process.exit(1);
    }
};

// Unhandled promise rejections
process.on("unhandledRejection", (reason, promise) => {
    console.error("🔴 Unhandled Rejection:", reason);
    shutdown();
});

// Termination signals
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

main();
