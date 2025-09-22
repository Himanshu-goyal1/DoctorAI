const chatWindow = document.getElementById('chat-window');
const chatForm = document.getElementById('chat-form');
const messageInput = document.getElementById('message-input');

// --- Event Listener for Form Submission ---
chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const userMessage = messageInput.value.trim();
    if (userMessage) {
        displayMessage(userMessage, 'user');
        messageInput.value = '';
        getBotResponse(userMessage);
    }
});

// --- Function to Display Messages ---
function displayMessage(message, sender) {
    const messageWrapper = document.createElement('div');
    messageWrapper.className = `flex ${sender === 'user' ? 'justify-end' : 'justify-start'}`;

    const messageBubble = document.createElement('div');
    messageBubble.className = `p-4 rounded-2xl max-w-lg shadow-md ${sender === 'user' ? 'bg-teal-600 text-white' : 'bg-gray-700 text-white'}`;
    messageBubble.innerHTML = `<p>${message}</p>`;

    messageWrapper.appendChild(messageBubble);
    chatWindow.appendChild(messageWrapper);
    scrollToBottom();
}

// --- Function to Get Bot Response ---
function getBotResponse(userInput) {
    const lowerCaseInput = userInput.toLowerCase();
    let botMessage = "";

    if (lowerCaseInput.includes('headache')) {
        botMessage = "For a common headache, some over-the-counter options are:<br>• Paracetamol (Acetaminophen)<br>• Ibuprofen<br>• Aspirin<br><br>Remember to follow the dosage instructions.";
    } else if (lowerCaseInput.includes('fever')) {
        botMessage = "To help reduce a fever, you could consider:<br>• Paracetamol (Acetaminophen)<br>• Ibuprofen<br><br>It's also important to stay hydrated.";
    } else if (lowerCaseInput.includes('cold') || lowerCaseInput.includes('cough')) {
        botMessage = "For cold and cough symptoms, common medicines include:<br>• <strong>For Cough:</strong> Dextromethorphan<br>• <strong>For Congestion:</strong> Phenylephrine or Pseudoephedrine<br>• <strong>For Runny Nose/Sneezing:</strong> Antihistamines like Cetirizine.";
    } else if (lowerCaseInput.includes('sore throat')) {
        botMessage = "For a sore throat, you can try:<br>• Medicated lozenges<br>• Pain relievers like Ibuprofen or Paracetamol<br>• Gargling with warm salt water can also provide relief.";
    } else if (lowerCaseInput.includes('allergy') || lowerCaseInput.includes('allergies')) {
        botMessage = "For common allergy symptoms, you might find relief with:<br>• Cetirizine<br>• Loratadine<br>• Fexofenadine<br><br>These are antihistamines that can help with sneezing, itching, and a runny nose.";
    } else if (lowerCaseInput.includes('stomach') || lowerCaseInput.includes('indigestion')) {
        botMessage = "For mild indigestion or an upset stomach, some options are:<br>• Antacids (e.g., Tums, Rolaids)<br>• Bismuth subsalicylate (e.g., Pepto-Bismol).";
    } else {
        botMessage = "I'm sorry, I don't have specific information for that condition. It's always best to consult a healthcare professional for an accurate diagnosis and treatment plan.";
    }
    
    setTimeout(() => {
        displayMessage(botMessage, 'bot');
    }, 800);
}

// --- Function to Scroll to the Bottom of Chat ---
function scrollToBottom() {
    chatWindow.scrollTop = chatWindow.scrollHeight;
}