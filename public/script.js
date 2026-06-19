const socket = io();
const username = localStorage.getItem("username");

socket.emit("join", username);

socket.on("message", (data) => {
    const div = document.createElement("div");

    if (data.user === "System") {
        div.className = "system";
        div.innerText = data.text;
    } else {
        div.className = "message " + (data.user === username ? "me" : "other");
        div.innerHTML = `<b>${data.user}</b><br>${data.text}`;
    }

    document.getElementById("messages").appendChild(div);
});
function send() {
    const msg = document.getElementById("msg").value;
    if (msg.trim()) {
        socket.emit("sendMessage", msg);
        document.getElementById("msg").value = "";
    }
}
