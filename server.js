const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

app.use(express.static("public"));

let users = {};

io.on("connection", (socket) => {
    socket.on("join", (username) => {
        users[socket.id] = username;
        io.emit("message", {
            user: "System",
            text: `${username} joined the chat`
        });
    });

    socket.on("sendMessage", (msg) => {
        io.emit("message", {
            user: users[socket.id],
            text: msg
        });
    });

    socket.on("disconnect", () => {
        if (users[socket.id]) {
            io.emit("message", {
                user: "System",
                text: `${users[socket.id]} left the chat`
            });
            delete users[socket.id];
        }
    });
});

http.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
