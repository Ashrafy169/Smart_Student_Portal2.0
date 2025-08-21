document.addEventListener('DOMContentLoaded', function() {
    const chatMessages = document.getElementById('chat-messages');
    const messageInput = document.getElementById('message-input');
    const sendBtn = document.getElementById('send-btn');
    const projectSelect = document.getElementById('project-select');
    
    // Sample team members for different projects
    const projectTeams = {
        'Computer Science Project': ['Sarah Miller', 'Alex Kim', 'John Doe', 'Emma Wilson', 'Mike Zhang'],
        'Physics Research Paper': ['Thomas Parker', 'Jessica Brown', 'John Doe', 'Lisa Garcia', 'David Lee'],
        'Business Case Study': ['Robert Johnson', 'Maria Lopez', 'John Doe']
    };
    
    // Function to get current time in HH:MM format
    function getCurrentTime() {
        const now = new Date();
        return now.getHours().toString().padStart(2, '0') + ':' + 
               now.getMinutes().toString().padStart(2, '0');
    }
    
    // Function to add a new message to the chat
    function addMessage(sender, content, isSent = false) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message');
        messageDiv.classList.add(isSent ? 'sent' : 'received');
        
        const senderDiv = document.createElement('div');
        senderDiv.classList.add('message-sender');
        senderDiv.textContent = sender;
        
        const contentDiv = document.createElement('div');
        contentDiv.classList.add('message-content');
        contentDiv.textContent = content;
        
        const timeDiv = document.createElement('div');
        timeDiv.classList.add('message-time');
        timeDiv.textContent = getCurrentTime();
        
        messageDiv.appendChild(senderDiv);
        messageDiv.appendChild(contentDiv);
        messageDiv.appendChild(timeDiv);
        chatMessages.appendChild(messageDiv);
        
        // Scroll to bottom of chat
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    // Function to simulate a team member message
    function simulateTeamMessage() {
        const selectedProject = projectSelect.value;
        const teamMembers = projectTeams[selectedProject];
        // Remove the current user from the list of possible senders
        const otherMembers = teamMembers.filter(member => member !== 'You');
        const randomMember = otherMembers[Math.floor(Math.random() * otherMembers.length)];
        
        const messages = [
            "I'll work on that part next.",
            "Does anyone have the research notes from last meeting?",
            "I've reviewed the latest version, looks good!",
            "Can we schedule a meeting to discuss this further?",
            "I found some additional resources that might help.",
            "The deadline is approaching, we should prioritize the remaining tasks.",
            "I've added my section to the shared document.",
            "Could someone proofread my part?",
            "Let's divide the remaining work equally.",
            "I'm available to help with any extra tasks if needed."
        ];
        
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        addMessage(randomMember, randomMessage);
    }
    
    // Send message when button is clicked
    sendBtn.addEventListener('click', function() {
        const message = messageInput.value.trim();
        if (message) {
            addMessage('You', message, true);
            messageInput.value = '';
            
            // Simulate a response after a short delay
            setTimeout(simulateTeamMessage, 1000 + Math.random() * 2000);
        }
    });
    
    // Send message when Enter key is pressed
    messageInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendBtn.click();
        }
    });
    
    // Change chat background based on selected project
    projectSelect.addEventListener('change', function() {
        const colors = {
            'Computer Science Project': '#e9f7ff',
            'Physics Research Paper': '#fff0e5',
            'Business Case Study': '#f0f9eb'
        };
        chatMessages.style.background = colors[this.value];
        
        // Add a notification about project change
        addMessage('System', `Chat switched to ${this.value} project`, false);
    });
    
    // Simulate receiving a message after page load
    setTimeout(() => {
        addMessage('System', 'Welcome to your group collaboration workspace! Start chatting with your team.', false);
    }, 500);
    
    // Periodically simulate team activity (every 30-60 seconds)
    setInterval(() => {
        if (Math.random() > 0.7) { // 30% chance of a random message
            simulateTeamMessage();
        }
    }, 30000);
});