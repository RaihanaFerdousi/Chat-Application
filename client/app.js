const params = new URLSearchParams(window.location.search);
const username = params.get('username');

const socket = io('ws://localhost:5000');

socket.on('message', data => {
    const el = document.createElement('li');

    el.classList.add("message");

    el.innerHTML = `
        <span class="user font-black text-gray-600 text-lg tracking-tight mb-1 px-1">${data.user}</span>
        <span class="text">${data.text}</span>
    `;

    document.querySelector('ul').appendChild(el);
});

document.querySelector('button').onclick = () => {
    const input = document.querySelector('input');
    const text = input.value;

    socket.emit('message', {
        user: username,
        text: text
    });

    input.value = "";
};