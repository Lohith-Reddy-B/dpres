// ========================================
// AI Chatbot Assistant - Disaster Preparedness
// ========================================

class DisasterChatbot {
    constructor() {
        this.isOpen = false;
        this.messages = [];
        this.init();
    }

    init() {
        this.createChatUI();
        this.attachEventListeners();
        this.addWelcomeMessage();
    }

    createChatUI() {
        const chatHTML = `
            <!-- Chatbot Container -->
            <div class="chatbot-container" id="chatbotContainer">
                <div class="chatbot-header">
                    <div class="chatbot-header-content">
                        <i class="fas fa-robot"></i>
                        <div>
                            <h4>DPRES Assistant</h4>
                            <span class="chatbot-status">
                                <span class="status-dot"></span> Online
                            </span>
                        </div>
                    </div>
                    <button class="chatbot-close" id="chatbotClose">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                
                <div class="chatbot-messages" id="chatbotMessages">
                    <!-- Messages will be added here -->
                </div>
                
                <div class="chatbot-quick-questions">
                    <p>Quick questions:</p>
                    <div class="quick-question-buttons">
                        <button class="quick-question" data-question="What should I do during an earthquake?">
                            Earthquake safety
                        </button>
                        <button class="quick-question" data-question="How to prepare for a flood?">
                            Flood preparation
                        </button>
                        <button class="quick-question" data-question="What is in an emergency kit?">
                            Emergency kit
                        </button>
                        <button class="quick-question" data-question="Cyclone safety tips">
                            Cyclone safety
                        </button>
                    </div>
                </div>
                
                <div class="chatbot-input-area">
                    <input 
                        type="text" 
                        id="chatbotInput" 
                        placeholder="Ask me about disaster preparedness..."
                        autocomplete="off"
                    >
                    <button class="chatbot-send" id="chatbotSend">
                        <i class="fas fa-paper-plane"></i>
                    </button>
                </div>
            </div>

            <!-- Chatbot Toggle Button -->
            <button class="chatbot-toggle" id="chatbotToggle">
                <i class="fas fa-comments"></i>
                <span class="chatbot-badge">AI</span>
            </button>
        `;

        document.body.insertAdjacentHTML('beforeend', chatHTML);
    }

    attachEventListeners() {
        const toggle = document.getElementById('chatbotToggle');
        const close = document.getElementById('chatbotClose');
        const send = document.getElementById('chatbotSend');
        const input = document.getElementById('chatbotInput');
        const quickQuestions = document.querySelectorAll('.quick-question');

        toggle.addEventListener('click', () => this.toggleChat());
        close.addEventListener('click', () => this.toggleChat());
        send.addEventListener('click', () => this.sendMessage());
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });

        quickQuestions.forEach(btn => {
            btn.addEventListener('click', () => {
                const question = btn.getAttribute('data-question');
                input.value = question;
                this.sendMessage();
            });
        });
    }

    toggleChat() {
        const container = document.getElementById('chatbotContainer');
        const toggle = document.getElementById('chatbotToggle');
        
        this.isOpen = !this.isOpen;
        
        if (this.isOpen) {
            container.classList.add('active');
            toggle.classList.add('hidden');
            document.getElementById('chatbotInput').focus();
        } else {
            container.classList.remove('active');
            toggle.classList.remove('hidden');
        }
    }

    addWelcomeMessage() {
        setTimeout(() => {
            this.addBotMessage("👋 Hello! I'm your DPRES AI Assistant. Ask me anything about disaster preparedness, safety measures, or emergency procedures!");
        }, 500);
    }

    sendMessage() {
        const input = document.getElementById('chatbotInput');
        const message = input.value.trim();

        if (!message) return;

        this.addUserMessage(message);
        input.value = '';

        // Simulate typing indicator
        this.showTypingIndicator();

        setTimeout(() => {
            this.hideTypingIndicator();
            const response = this.generateResponse(message);
            this.addBotMessage(response);
        }, 1000 + Math.random() * 1000);
    }

    addUserMessage(message) {
        const messagesContainer = document.getElementById('chatbotMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'chatbot-message user-message';
        messageDiv.innerHTML = `
            <div class="message-content">${this.escapeHtml(message)}</div>
            <div class="message-time">${this.getCurrentTime()}</div>
        `;
        messagesContainer.appendChild(messageDiv);
        this.scrollToBottom();
    }

    addBotMessage(message) {
        const messagesContainer = document.getElementById('chatbotMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'chatbot-message bot-message';
        messageDiv.innerHTML = `
            <div class="bot-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-wrapper">
                <div class="message-content">${message}</div>
                <div class="message-time">${this.getCurrentTime()}</div>
            </div>
        `;
        messagesContainer.appendChild(messageDiv);
        this.scrollToBottom();
    }

    showTypingIndicator() {
        const messagesContainer = document.getElementById('chatbotMessages');
        const typingDiv = document.createElement('div');
        typingDiv.className = 'chatbot-message bot-message typing-indicator';
        typingDiv.id = 'typingIndicator';
        typingDiv.innerHTML = `
            <div class="bot-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-wrapper">
                <div class="typing-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        `;
        messagesContainer.appendChild(typingDiv);
        this.scrollToBottom();
    }

    hideTypingIndicator() {
        const indicator = document.getElementById('typingIndicator');
        if (indicator) indicator.remove();
    }

    generateResponse(question) {
        const lowerQuestion = question.toLowerCase();

        // Earthquake responses
        if (lowerQuestion.includes('earthquake')) {
            if (lowerQuestion.includes('during') || lowerQuestion.includes('what to do')) {
                return "🏚️ <strong>During an Earthquake:</strong><br><br>1. <strong>DROP</strong> to your hands and knees<br>2. <strong>COVER</strong> your head under a sturdy desk/table<br>3. <strong>HOLD ON</strong> until shaking stops<br>4. Stay away from windows and heavy objects<br>5. If outside, move away from buildings<br><br>Never use elevators! 🚫";
            } else if (lowerQuestion.includes('before') || lowerQuestion.includes('prepare')) {
                return "📋 <strong>Earthquake Preparation:</strong><br><br>✓ Secure heavy furniture to walls<br>✓ Identify safe spots in each room<br>✓ Practice DROP-COVER-HOLD drills<br>✓ Keep emergency kit ready<br>✓ Know how to shut off utilities<br>✓ Create family emergency plan";
            } else {
                return "⚠️ Earthquakes occur without warning. Key safety: <strong>DROP, COVER, HOLD ON</strong>. Would you like to know about earthquake preparation or what to do during/after?";
            }
        }

        // Flood responses
        if (lowerQuestion.includes('flood')) {
            if (lowerQuestion.includes('prepare') || lowerQuestion.includes('before')) {
                return "🌊 <strong>Flood Preparation:</strong><br><br>✓ Know evacuation routes<br>✓ Elevate electrical appliances<br>✓ Install check valves<br>✓ Keep important documents waterproof<br>✓ Stock emergency supplies<br>✓ Have a battery-powered radio<br><br>⚠️ Never ignore evacuation orders!";
            } else if (lowerQuestion.includes('during')) {
                return "🚨 <strong>During a Flood:</strong><br><br>1. Move to higher ground immediately<br>2. NEVER walk/drive through flood water<br>3. Just 6 inches can knock you down<br>4. 12 inches can carry away a car<br>5. Turn off utilities if told to do so<br>6. Listen to emergency broadcasts";
            } else {
                return "💧 Floods are the most common disaster. Key rule: <strong>Turn Around, Don't Drown!</strong> Never enter flood waters. What specific aspect would you like to know?";
            }
        }

        // Cyclone/Hurricane responses
        if (lowerQuestion.includes('cyclone') || lowerQuestion.includes('hurricane') || lowerQuestion.includes('typhoon')) {
            if (lowerQuestion.includes('prepare') || lowerQuestion.includes('before')) {
                return "🌀 <strong>Cyclone Preparation:</strong><br><br>✓ Stock 3-7 days of supplies<br>✓ Secure outdoor objects<br>✓ Board up windows<br>✓ Fill bathtub with water<br>✓ Charge all devices<br>✓ Know shelter locations<br>✓ Keep car fueled";
            } else if (lowerQuestion.includes('during') || lowerQuestion.includes('eye')) {
                return "🌪️ <strong>During a Cyclone:</strong><br><br>1. Stay indoors, away from windows<br>2. Go to interior room on lowest floor<br>3. Listen to weather updates<br>4. <strong>IMPORTANT:</strong> Don't go outside during the 'eye' - the other side will hit soon!<br>5. Stay calm and patient";
            } else {
                return "🌀 Cyclones have sustained winds of 74+ mph. The 'eye' is a calm center but the storm continues. Always follow evacuation orders. What would you like to know?";
            }
        }

        // Fire responses
        if (lowerQuestion.includes('fire')) {
            if (lowerQuestion.includes('escape') || lowerQuestion.includes('during')) {
                return "🔥 <strong>During a Fire:</strong><br><br>1. Get out immediately - don't waste time<br>2. Stay low under smoke<br>3. Feel doors before opening (hot = fire behind)<br>4. Use stairs, NEVER elevators<br>5. Call 911 from outside<br>6. Never go back inside<br><br>❌ If clothes catch fire: STOP, DROP, and ROLL!";
            } else if (lowerQuestion.includes('prevent') || lowerQuestion.includes('safety')) {
                return "🛡️ <strong>Fire Safety Tips:</strong><br><br>✓ Install smoke alarms (test monthly)<br>✓ Keep fire extinguisher handy<br>✓ Create escape plan (2 ways out)<br>✓ Practice escape drills<br>✓ Don't overload electrical outlets<br>✓ Never leave cooking unattended";
            } else {
                return "🚒 Fire safety is critical! Remember: <strong>Get Out, Stay Out, Call for Help</strong>. Would you like to know about fire escape plans or prevention?";
            }
        }

        // Pandemic responses
        if (lowerQuestion.includes('pandemic') || lowerQuestion.includes('disease') || lowerQuestion.includes('covid')) {
            return "🦠 <strong>Pandemic Safety:</strong><br><br>✓ Wash hands for 20+ seconds<br>✓ Wear masks in crowded areas<br>✓ Maintain social distance (6 feet)<br>✓ Get vaccinated<br>✓ Cover coughs/sneezes<br>✓ Stay home if sick<br>✓ Disinfect surfaces<br>✓ Stock essential medicines";
        }

        // Emergency kit
        if (lowerQuestion.includes('emergency kit') || lowerQuestion.includes('supplies') || lowerQuestion.includes('what to pack')) {
            return "🎒 <strong>Emergency Kit Essentials:</strong><br><br>💧 Water (1 gallon per person per day)<br>🍎 Non-perishable food (3-day supply)<br>🔦 Flashlight & extra batteries<br>📻 Battery/hand-crank radio<br>💊 First aid kit & medications<br>📱 Phone charger (battery/solar)<br>💵 Cash<br>📄 Important documents (copies)<br>🧹 Sanitation supplies<br>🔧 Basic tools";
        }

        // Emergency contacts
        if (lowerQuestion.includes('emergency number') || lowerQuestion.includes('helpline') || lowerQuestion.includes('call')) {
            return "📞 <strong>Emergency Contacts:</strong><br><br>🚨 All Emergencies: <strong>911</strong><br>🚓 Police: <strong>100</strong><br>🚒 Fire: <strong>101</strong><br>🚑 Ambulance: <strong>102</strong><br>⛑️ Disaster Management: <strong>108</strong><br>🏥 Health Helpline: <strong>1075</strong><br><br>Save these numbers in your phone!";
        }

        // Evacuation
        if (lowerQuestion.includes('evacuate') || lowerQuestion.includes('evacuation')) {
            return "🚶 <strong>Evacuation Tips:</strong><br><br>1. Follow official evacuation orders<br>2. Take your emergency kit<br>3. Lock doors/windows<br>4. Turn off utilities if instructed<br>5. Leave early - don't wait<br>6. Use recommended routes<br>7. Tell someone where you're going<br>8. Take pets if possible<br><br>Never delay evacuation!";
        }

        // Quiz or assessment
        if (lowerQuestion.includes('quiz') || lowerQuestion.includes('test') || lowerQuestion.includes('assessment')) {
            return "📝 Great! You can take quizzes to test your knowledge. Visit the <strong>Quizzes & Assessments</strong> page to:<br><br>✓ Test your disaster preparedness knowledge<br>✓ Get instant feedback<br>✓ Track your progress<br>✓ Earn certificates<br><br>Would you like tips for a specific disaster type first?";
        }

        // General help
        if (lowerQuestion.includes('help') || lowerQuestion.includes('hello') || lowerQuestion.includes('hi')) {
            return "👋 I'm here to help! I can answer questions about:<br><br>🏚️ Earthquakes<br>🌊 Floods<br>🌀 Cyclones<br>🔥 Fires<br>🦠 Pandemics<br>🎒 Emergency kits<br>📞 Emergency contacts<br><br>Just ask me anything! 😊";
        }

        // Default response
        return `🤔 I can help with:<br><br>
                • <strong>"What to do during an earthquake"</strong><br>
                • <strong>"How to prepare for a flood"</strong><br>
                • <strong>"Cyclone safety tips"</strong><br>
                • <strong>"Fire escape plan"</strong><br>
                • <strong>"Emergency kit essentials"</strong><br>
                • <strong>"Emergency contact numbers"</strong><br><br>
                Try asking one of these questions, or explore the learning modules for detailed information! 📚`;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    getCurrentTime() {
        const now = new Date();
        return now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    }

    scrollToBottom() {
        const messagesContainer = document.getElementById('chatbotMessages');
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
}

// Initialize chatbot when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new DisasterChatbot();
    });
} else {
    new DisasterChatbot();
}
