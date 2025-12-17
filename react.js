document.addEventListener('DOMContentLoaded', function() {

    // ==============================================
    // 1. IMPACT COUNTER ANIMATION LOGIC
    // ==============================================
    const counters = document.querySelectorAll('.count');
    const impactSection = document.querySelector('.impact-counter');
    let hasAnimated = false; 

    const animateCounter = () => {
        if (hasAnimated) return;
        hasAnimated = true;

        counters.forEach(counter => {
            // Read target value from the HTML data attribute
            const target = +counter.getAttribute('data-target');
            // The step duration controls the speed (e.g., 3ms for a quick 300ms total duration)
            const stepDuration = 3; 

            // Initialize display to '0'
            counter.innerText = '0';
            
            const updateCount = () => {
                const count = +counter.innerText;
                // Calculate increment based on target for proportional step size (100 total steps)
                const inc = target / 100; 

                if (count < target) {
                    // Update the number and round up
                    counter.innerText = Math.ceil(count + inc);
                    
                    setTimeout(updateCount, stepDuration);
                } else {
                    // Set the final value exactly
                    counter.innerText = target;
                }
            };

            updateCount();
        });
    }
    
    // Set up Intersection Observer to run the animation
    if (impactSection && counters.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !hasAnimated) {
                    animateCounter();
                    // Stop observing once animated (optional optimization)
                    observer.unobserve(impactSection);
                } 
            });
        }, { 
            threshold: 0.5 // Trigger when 50% of the element is visible
        });
        observer.observe(impactSection);
    }


    // ==============================================
    // 2. CHAT BOT WIDGET LOGIC
    // ==============================================
    const chatOpenBtn = document.getElementById('chatbot-open-btn');
    const chatCloseBtn = document.getElementById('chatbot-close-btn');
    const chatWindow = document.getElementById('chat-window');
    const chatBodyContent = document.getElementById('chat-body-content'); 
    const chatInteractions = document.getElementById('chat-interactions'); 

    // --- REPLACE THIS PLACEHOLDER WITH YOUR ACTUAL NUMBER ---
    const WHATSAPP_URL = "https://wa.me/YOUR_WHATSAPP_NUMBER?text=Hello%20UNAYT%2C%20I%20came%20from%20the%20website%20chatbot%20and%20need%20assistance."; 
    
    let currentStep = 'start'; 
    const BOT_RESPONSE_DELAY = 300; 
    const initialWelcomeMessage = "Hi there! I'm UNAYT's assistant. How can I help you kickstart your strategy today?";

    // --- Utility Functions ---
    
    function clearChatMessages() {
        chatBodyContent.innerHTML = '';
    }

    function appendMessage(message, sender) {
        const messageElement = document.createElement('div');
        messageElement.classList.add('chat-message', sender);
        messageElement.innerHTML = message; 
        
        chatBodyContent.appendChild(messageElement);
        
        // Auto-scroll to the latest message (scrolling the parent container)
        chatBodyContent.parentElement.scrollTop = chatBodyContent.parentElement.scrollHeight;
    }

    function clearInteractions() {
        chatInteractions.innerHTML = '';
    }

    // --- Conversation Flow Data ---

    const questions = {
        'start': {
            options: [
                { text: "I need to start a project", next: 'q1_project' },
                { text: "I just have a few questions", next: 'redirect' },
                { text: "Schedule a call", next: 'redirect' } 
            ]
        },
        'q1_project': {
            bot: "Great! Which of these areas are you most interested in right now?",
            options: [
                { text: "Brand Identity/Clarity", next: 'q2_identity' },
                { text: "Social Media Strategy", next: 'q2_social' },
                { text: "I need a full strategy", next: 'redirect' }
            ]
        },
        'q2_identity': {
            bot: "Fantastic! Branding and clarity are our specialty. Our team can help you define your vision.",
            options: [
                { text: "Connect me to the team", next: 'redirect' }
            ]
        },
        'q2_social': {
            bot: "Visibility is key! Our social strategies focus on consistent, meaningful growth.",
            options: [
                { text: "Connect me to the team", next: 'redirect' }
            ]
        },
        'redirect': {
            bot: "To ensure you get the fastest, most personalized response, please click the link below to chat with our team directly on WhatsApp:",
            options: [
                { text: "Connect via WhatsApp →", action: () => window.open(WHATSAPP_URL, '_blank') }
            ]
        }
    };

    /**
     * Renders the bot message and interaction buttons for the current step.
     */
    function renderOptions() {
        clearInteractions();
        const step = questions[currentStep];

        if (!step) return;
        
        // 1. Append the BOT's question
        if (step.bot) {
            setTimeout(() => {
                appendMessage(step.bot, 'bot');
            }, BOT_RESPONSE_DELAY); 
        }

        // 2. Delay rendering the interaction buttons to match the bot's response delay
        const interactionDelay = step.bot ? BOT_RESPONSE_DELAY + 100 : 0; 
        
        setTimeout(() => {
            step.options.forEach(option => {
                const btn = document.createElement('button');
                btn.classList.add('chat-option-btn');
                btn.textContent = option.text;

                btn.addEventListener('click', () => {
                    // Display user choice
                    appendMessage(option.text, 'user');
                    
                    // Clear buttons to prevent further clicks
                    clearInteractions(); 
                    
                    // Handle action or go to the next step
                    if (option.action) {
                        option.action(); 
                    } else {
                        currentStep = option.next;
                        renderOptions();
                    }
                });
                chatInteractions.appendChild(btn);
            });
        }, interactionDelay);
    }

    // --- C. Chat Widget Open/Close Logic ---

    chatOpenBtn.addEventListener('click', () => {
        chatWindow.classList.remove('hidden');
        chatOpenBtn.classList.add('hidden');
        
        // Clear history on open and display initial message
        clearChatMessages(); 
        appendMessage(initialWelcomeMessage, 'bot');

        currentStep = 'start'; 
        renderOptions(); 
    });

    chatCloseBtn.addEventListener('click', () => {
        chatWindow.classList.add('hidden');
        chatOpenBtn.classList.remove('hidden');
        clearInteractions();
    });
    
    
    // ==============================================
    // 3. SCROLL TO TOP BUTTON LOGIC
    // ==============================================
    const scrollToTopBtn = document.getElementById('scroll-to-top-btn');
    const SCROLL_THRESHOLD = 300; 

    // Function to handle visibility (simplified to use only CSS class)
    const toggleScrollTopButton = () => {
        if (!scrollToTopBtn) return; // Exit if element doesn't exist
        
        if (window.scrollY > SCROLL_THRESHOLD) {
            // SHOW: Remove the hidden class
            scrollToTopBtn.classList.remove('hidden-arrow');
        } else {
            // HIDE: Add the hidden class
            scrollToTopBtn.classList.add('hidden-arrow');
        }
    };
    
    // Event Listener for scrolling
    window.addEventListener('scroll', toggleScrollTopButton);

    // Event Listener for clicking the button
    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Initial check on load to ensure state is correct
    toggleScrollTopButton();

});