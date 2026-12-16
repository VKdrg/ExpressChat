const socket = io();

socket.on('connect', () => {
    console.log('Socket server connected.');
    
    socket.emit('chatMessage', 'Chat Message');
    socket.on('serverMessage', (message) => {
        console.log('Server response : ', message);
    })

    const messages = document.getElementById('messages');
    const form = document.getElementById('chatForm');
    const input = document.getElementById('messageInput');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const message = '><a href="/profile/${user.id}">' + user.username + '</a> : ' + input.value
        if (message.trim() !== '') {
            socket.emit('chatMessage', message);
            input.value = '';
        }

        socket.on('serverMessage', (message) => {
            const p = document.createElement('p');
            p.textContent = message;
            messages.appendChild(p);
        })
    })
})