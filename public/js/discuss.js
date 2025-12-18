// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck
/* eslint-disable no-undef */

const socket = io(window.location.origin);

socket.on("info", (message) => {
    console.log(message);

    const chat = document.getElementById("chat");
    if (!chat) return;

    const article = document.createElement("article");
    article.textContent = message;

    chat.appendChild(article);
});


socket.on("message", (message) => {
    console.log(message);
    message = JSON.parse(message)
    const chat = document.getElementById("chat");
    if (!chat) return;

    const article = document.createElement("article");

    const date = new Date(message.date).toLocaleString();

    article.innerHTML = `
        <strong>${message.author}</strong>
        <span> (${date})</span>
        <div>${message.safeContent}</div>
    `;

    chat.appendChild(article);
});

const button = document.getElementById("send");
const textarea = document.getElementById("prompt");

button.addEventListener("click", () => {
    const content = textarea.value.trim();
    if (!content) return;

    socket.emit("message", content);
    textarea.value = "";
});
