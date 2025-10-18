document.addEventListener('DOMContentLoaded', function() {
    var container = document.getElementById('chat-container');
    var chatbotButton = document.getElementById('chatbot-btn');

    fetch('/chatbot')
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok ' + response.statusText);
        }
        return response.text();
    })
    .then(html => {
        container.innerHTML = html;
        initializeChat();
    })
    .catch(error => {
        console.error('Fetch error:', error);
    });

    function initializeChat() {
        var sendButton = document.querySelector('#send-button');
        var closeButton = document.querySelector('#close-chat-btn');

        if (sendButton) {
            sendButton.addEventListener('click', function() {
                var input = document.querySelector('#message-input');
                var message = input.value.trim();
                if (message) {
                    addMessage(message, 'sent');
                    input.value = '';
                }
            });
        }

        if (closeButton) {
            closeButton.addEventListener('click', closeChat);
        }
    }

    function addMessage(text, type) {
        var chatBody = document.getElementById('chat-body');
        var messageDiv = document.createElement('div');
        messageDiv.className = 'message ' + type;
        var messageParagraph = document.createElement('p');
        messageParagraph.textContent = text;
        messageDiv.appendChild(messageParagraph);
        chatBody.appendChild(messageDiv);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    chatbotButton.addEventListener('click', function() {
        container.style.display = 'block';
        container.style.width = '300px';
        container.style.height = '400px';
        setTimeout(() => container.classList.add('active'), 10);
        chatbotButton.style.opacity = '0'; // Hide the button smoothly
    });

    function closeChat() {
        if (container.classList.contains('active')) {
            container.classList.remove('active');
            chatbotButton.style.opacity = '1'; // Re-show the button smoothly
            setTimeout(() => {
                container.style.display = 'none';
                container.style.width = '0';
                container.style.height = '0';
            }, 500); // Ensure the delay matches the CSS transition
        }
    }
});
