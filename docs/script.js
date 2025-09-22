// Get DOM elements
const chatWindow = document.getElementById('chat-window');
const chatForm = document.getElementById('chat-form');
const messageInput = document.getElementById('message-input');

// --- Event Listener for Form Submission ---
chatForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevents the default form submission behavior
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
        botMessage = "For a common headache, some over-the-counter options are:<br>• **Paracetamol** (Acetaminophen)<br>• **Ibuprofen**<br>• **Aspirin**<br><br><strong>Health Tips:</strong> Make sure you're staying hydrated, as dehydration is a common cause. Also, try to get enough rest and consider gentle neck stretches to relieve tension headaches.";
    } else if (lowerCaseInput.includes('fever')) {
        botMessage = "To help reduce a fever, you could consider:<br>• **Paracetamol** (Acetaminophen)<br>• **Ibuprofen**<br><br><strong>Health Tips:</strong> It's crucial to stay well-hydrated. You can also take a lukewarm bath to help lower your body temperature and wear light clothing to allow heat to escape.";
    } else if (lowerCaseInput.includes('cold') || lowerCaseInput.includes('cough')) {
        botMessage = "For cold and cough symptoms, common medicines include:<br>• **For Cough:** Dextromethorphan<br>• **For Congestion:** Phenylephrine or Pseudoephedrine<br>• **For Runny Nose/Sneezing:** Antihistamines like Cetirizine.<br><br><strong>Health Tips:</strong> A warm drink with honey and lemon can soothe a sore throat. Using a humidifier can help with congestion, and getting plenty of rest is key to recovery.";
    } else if (lowerCaseInput.includes('sore throat')) {
        botMessage = "For a sore throat, you can try:<br>• Medicated lozenges<br>• Pain relievers like Ibuprofen or Paracetamol<br><br><strong>Health Tips:</strong> Gargling with warm salt water can provide significant relief. Also, drinking soothing liquids like warm tea or broth can help ease the pain and keep you hydrated.";
    } else if (lowerCaseInput.includes('allergy') || lowerCaseInput.includes('allergies')) {
        botMessage = "For common allergy symptoms, you might find relief with:<br>• **Cetirizine**<br>• **Loratadine**<br>• **Fexofenadine**<br><br><strong>Health Tips:</strong> These are antihistamines that can help with sneezing, itching, and a runny nose. Try to identify and avoid your triggers, such as pollen or pet dander. Keeping your home clean and using an air purifier can also help.";
    } else if (lowerCaseInput.includes('stomach') || lowerCaseInput.includes('indigestion')) {
        botMessage = "For mild indigestion or an upset stomach, some options are:<br>• **Antacids** (e.g., Tums, Rolaids)<br>• **Bismuth subsalicylate** (e.g., Pepto-Bismol).<br><br><strong>Health Tips:</strong> Try eating smaller, more frequent meals. Avoid spicy, greasy, or acidic foods. A warm compress on your stomach can also provide some comfort.";
    } else if (lowerCaseInput.includes('muscle ache') || lowerCaseInput.includes('joint pain')) {
        botMessage = "For muscle aches or joint pain, over-the-counter pain relievers like **ibuprofen** or **naproxen** can be helpful. Applying a cold or hot compress may also provide relief.<br><br><strong>Health Tips:</strong> Gentle stretching and light activity can improve blood flow. Ensure you're not over-exerting yourself and consider taking a warm bath with Epsom salts to relax your muscles.";
    } else if (lowerCaseInput.includes('sleeplessness') || lowerCaseInput.includes('insomnia')) {
        botMessage = "If you're having trouble sleeping, consider over-the-counter sleep aids containing **diphenhydramine**. Establishing a consistent sleep schedule and avoiding caffeine before bed can also help.<br><br><strong>Health Tips:</strong> Practice good sleep hygiene: keep your bedroom dark, cool, and quiet. Avoid screen time for at least an hour before bed and try a calming activity like reading or meditation.";
    } else if (lowerCaseInput.includes('heartburn') || lowerCaseInput.includes('acid reflux')) {
        botMessage = "For heartburn or acid reflux, you can use **antacids** like Tums or **H2 blockers** such as famotidine.<br><br><strong>Health Tips:</strong> Avoid trigger foods like coffee, alcohol, and spicy items. Try to not lie down immediately after eating, and elevate the head of your bed to prevent acid from coming up.";
    } else if (lowerCaseInput.includes('skin rash') || lowerCaseInput.includes('itchy skin')) {
        botMessage = "For a minor skin rash or itchy skin, you could try an over-the-counter **hydrocortisone cream** or an oral **antihistamine**. <br><br><strong>Health Tips:</strong> Avoid scratching the affected area. Take cool baths with colloidal oatmeal and wear loose, breathable clothing to prevent further irritation.";
    } else if (lowerCaseInput.includes('diarrhea')) {
        botMessage = "For diarrhea, an anti-diarrheal medicine like **loperamide** can help. It's also very important to stay hydrated by drinking plenty of fluids with electrolytes.<br><br><strong>Health Tips:</strong> Follow the BRAT diet (Bananas, Rice, Applesauce, Toast) which consists of low-fiber foods that can help firm up your stool. Avoid dairy and high-fat foods until symptoms improve.";
    } else if (lowerCaseInput.includes('constipation')) {
        botMessage = "For constipation, try to increase your fiber intake and drink more water. A **stool softener** or a **fiber supplement** like psyllium husk can also be effective.<br><br><strong>Health Tips:</strong> Regular physical activity can help stimulate bowel movements. Try incorporating more high-fiber foods like fruits, vegetables, and whole grains into your diet.";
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
}

// --- Function to Scroll to the Bottom of Chat ---
function scrollToBottom() {
    chatWindow.scrollTop = chatWindow.scrollHeight;
}
