// Full conversation history is sent with every request so the model retains context.
const messages = [];
const API_URL = window.CHAT_API_URL || 'http://localhost:3000';
const chatDisplay = document.getElementById('chatDisplay');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');

function renderMessage(role, content) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}`;
    messageDiv.textContent = content;
    chatDisplay.appendChild(messageDiv);
    chatDisplay.scrollTop = chatDisplay.scrollHeight;
}

function setLoading(isLoading) {
    sendBtn.disabled = isLoading;
    messageInput.disabled = isLoading;
    sendBtn.textContent = isLoading ? 'Thinking…' : 'Send';
}

async function sendMessage() {
    const text = messageInput.value.trim();
    if (!text || sendBtn.disabled) return;

    messages.push({ role: 'user', content: text });
    renderMessage('user', text);
    messageInput.value = '';
    setLoading(true);

    try {
        const response = await fetch(`${API_URL}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ messages })
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'The server returned an error.');

        messages.push({ role: 'assistant', content: data.reply });
        renderMessage('assistant', data.reply);
    } catch (error) {
        messages.pop();
        renderMessage('assistant', `Sorry, I could not get a response. ${error.message}`);
    } finally {
        setLoading(false);
        messageInput.focus();
    }
}

sendBtn.addEventListener('click', sendMessage);
messageInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') sendMessage();
});
