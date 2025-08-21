document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const chatWidget = document.getElementById('chat-widget');
    const chatButton = document.getElementById('chat-button');
    const closeChat = document.getElementById('close-chat');
    const openChatBtn = document.getElementById('open-chat');
    const messageInput = document.getElementById('message-input');
    const sendMessageBtn = document.getElementById('send-message');
    const chatMessages = document.getElementById('chat-messages');
    const faqItems = document.querySelectorAll('.faq-item');
    const viewArticlesBtn = document.getElementById('view-articles');
    const callSupportBtn = document.getElementById('call-support');
    const policyModal = document.getElementById('policy-modal');
    const supportModal = document.getElementById('support-modal');
    const closePolicyBtn = document.getElementById('close-policy');
    const closeSupportBtn = document.getElementById('close-support');
    
    // Toggle chat widget
    function toggleChat() {
        chatWidget.classList.toggle('active');
    }
    
    // Open chat
    chatButton.addEventListener('click', toggleChat);
    openChatBtn.addEventListener('click', toggleChat);
    
    // Close chat
    closeChat.addEventListener('click', toggleChat);
    
    // FAQ functionality
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            item.classList.toggle('active');
        });
    });
    
    // Show policy modal
    viewArticlesBtn.addEventListener('click', () => {
        policyModal.style.display = 'block';
    });
    
    // Show support numbers modal
    callSupportBtn.addEventListener('click', () => {
        supportModal.style.display = 'block';
    });
    
    // Close modals
    closePolicyBtn.addEventListener('click', () => {
        policyModal.style.display = 'none';
    });
    
    closeSupportBtn.addEventListener('click', () => {
        supportModal.style.display = 'none';
    });
    
    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === policyModal) {
            policyModal.style.display = 'none';
        }
        if (e.target === supportModal) {
            supportModal.style.display = 'none';
        }
    });
    
    // Send message function
    function sendMessage() {
        const message = messageInput.value.trim();
        if (message) {
            // Add user message
            addMessage(message, 'user');
            messageInput.value = '';
            
            // Simulate agent response after a short delay
            setTimeout(() => {
                simulateAgentResponse(message);
            }, 1000);
        }
    }
    
    // Add message to chat
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', `${sender}-message`);
        
        const messageP = document.createElement('p');
        messageP.textContent = text;
        
        const timestamp = document.createElement('span');
        timestamp.classList.add('timestamp');
        timestamp.textContent = getCurrentTime();
        
        messageDiv.appendChild(messageP);
        messageDiv.appendChild(timestamp);
        chatMessages.appendChild(messageDiv);
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    // Get current time for timestamp
    function getCurrentTime() {
        const now = new Date();
        return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    
    // Simulate agent response
    function simulateAgentResponse(userMessage) {
        let response;
        
        // Simple response logic based on keywords
        if (userMessage.toLowerCase().includes('password')) {
            response = "For password issues, you can reset it from the login page. Would you like me to send you a password reset link?";
        } else if (userMessage.toLowerCase().includes('billing') || userMessage.toLowerCase().includes('payment')) {
            response = "For billing inquiries, please visit the Billing section in your account settings. Is there a specific issue you're facing?";
        } else if (userMessage.toLowerCase().includes('bug') || userMessage.toLowerCase().includes('error')) {
            response = "I'm sorry you're experiencing issues. Could you please describe the error in more detail? What were you doing when it occurred?";
        } else if (userMessage.toLowerCase().includes('thank')) {
            response = "You're welcome! Is there anything else I can help you with today?";
        } else if (userMessage.toLowerCase().includes('policy') || userMessage.toLowerCase().includes('privacy')) {
            response = "You can view our website policies by clicking the 'View Articles' button on the main help page. Would you like me to open that for you?";
        } else if (userMessage.toLowerCase().includes('call') || userMessage.toLowerCase().includes('phone')) {
            response = "You can find all our support numbers by clicking the 'Call Now' button on the main help page. Would you like me to show you our contact information?";
        } else {
            response = "I understand. Our team is looking into this. Can you provide more details so we can assist you better?";
        }
        
        addMessage(response, 'agent');
    }
    
    // Event listeners for sending messages
    sendMessageBtn.addEventListener('click', sendMessage);
    messageInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // Simulate initial agent message if chat is opened
    chatButton.addEventListener('click', function() {
        if (chatMessages.querySelectorAll('.message').length <= 1) {
            setTimeout(() => {
                addMessage("Hi there! How can I help you with your project today?", 'agent');
            }, 500);
        }
    });
    
    // Simulate typing indicator (optional enhancement)
    function showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.id = 'typing-indicator';
        typingDiv.classList.add('message', 'agent-message');
        typingDiv.innerHTML = '<p>Typing...</p>';
        chatMessages.appendChild(typingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        return typingDiv;
    }
    
    // Additional feature: Send automated help options after initial response
    function sendHelpOptions() {
        setTimeout(() => {
            const optionsMessage = "Here are some quick options: \n1. Reset password \n2. Billing issue \n3. Report a bug \n4. Speak to human agent";
            addMessage(optionsMessage, 'agent');
        }, 1500);
    }
});