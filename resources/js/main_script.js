// Dark Mode Toggle
document.addEventListener('DOMContentLoaded', () => {
    const darkModeBtn = document.querySelector('.toggle-btn:has(.app-mode[src*="night"], .app-mode[src*="day"])');
    const darkModeIcon = darkModeBtn?.querySelector('.app-mode');
    let isDarkMode = false;

    if (darkModeBtn && darkModeIcon) {
        darkModeBtn.addEventListener('click', () => {
            isDarkMode = !isDarkMode;
            document.body.classList.toggle('dark-mode', isDarkMode);
            darkModeIcon.src = isDarkMode ? '/images/day.png' : '/images/night.png';
        });
    }

    // Tab slider for Work/Education toggle
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabSlider = document.querySelector('.tab-slider');
    const windowInner = document.querySelector('.s2-window-inner');
    const s2Window = document.querySelector('.s2-window');
    const workTab = document.querySelector('.work-tab');
    const educationTab = document.querySelector('.education-tab');
    
    // Function to set window height based on active tab
    function setActiveTabHeight(index) {
        if (s2Window) {
            const activeTab = index === 0 ? workTab : educationTab;
            if (activeTab) {
                s2Window.style.height = activeTab.getBoundingClientRect().height + 'px';
            }
        }
    }
    
    // Set initial height after fonts and content are loaded
    setTimeout(() => {
        setActiveTabHeight(0);
    }, 100);
    
    tabBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            // Remove active from all, add to clicked
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Slide the background
            tabSlider.style.transform = `translateX(${index * 100}%)`;
            
            // Slide the content window
            if (windowInner) {
                windowInner.style.transform = `translateX(${index * -50}%)`;
            }
            
            // Adjust height to active tab
            setActiveTabHeight(index);
        });
    });
});

// PFP Carousel - Click to cycle cards
document.addEventListener('DOMContentLoaded', () => {
    const pfpHolders = document.querySelectorAll('.pfp-holder');
    
    // Define the rotation/position states for each position in the stack
    const states = [
        { transform: 'rotate(10deg) translateX(20px) translateZ(0px)', zIndex: 1 },   // Back right
        { transform: 'rotate(0deg) translateX(0px) translateZ(0px)', zIndex: 2 },     // Middle
        { transform: 'rotate(-10deg) translateX(-20px) translateZ(0px)', zIndex: 3 }  // Front left
    ];
    
    // Track current position of each card (0, 1, 2)
    let positions = [0, 1, 2];
    let animationsComplete = 0;
    
    // Apply state to a card
    function applyState(card, stateIndex) {
        card.style.transform = states[stateIndex].transform;
        card.style.zIndex = states[stateIndex].zIndex;
        card.style.opacity = '1'; // Ensure carousel items are visible
    }
    
    // Cycle the carousel - move front card to back
    function cycleCarousel() {
        // Shift positions: each card moves up one position, last goes to first
        positions = positions.map(pos => (pos + 1) % 3);
        
        // Apply new states
        pfpHolders.forEach((card, index) => {
            applyState(card, positions[index]);
        });
    }
    
    // Wait for each card's animation to finish
    pfpHolders.forEach((card, index) => {
        card.addEventListener('click', cycleCarousel);
    });
});

// Scroll reveal for timeline items, sub-containers, project cards, and blog cards
document.addEventListener('DOMContentLoaded', () => {
    const timelineItems = document.querySelectorAll('.timeline-item');
    const subContainer1 = document.querySelector('.sub-container-1');
    const subContainer2 = document.querySelector('.sub-container-2');
    const projectCards = document.querySelectorAll('.project-card');
    const blogCards = document.querySelectorAll('.blog-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            } else {
                entry.target.classList.remove('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px 0px 0px'
    });
    
    timelineItems.forEach(item => {
        observer.observe(item);
    });
    
    projectCards.forEach(card => {
        observer.observe(card);
    });
    
    blogCards.forEach(card => {
        observer.observe(card);
    });
    
    if (subContainer1) {
        observer.observe(subContainer1);
    }
    
    if (subContainer2) {
        observer.observe(subContainer2);
    }
});

// Project slideshow
document.addEventListener('DOMContentLoaded', () => {
    const slideshows = {
        cics: ['/project_thumbnails/cics1.webp', '/project_thumbnails/cics2.webp', '/project_thumbnails/cics3.webp'],
        yame: ['/project_thumbnails/yameT1.webp', '/project_thumbnails/yameT2.webp', '/project_thumbnails/yameT3.webp']
    };
    
    const slideshowDelays = {
        cics: 4000,  // Start first change at 4s
        yame: 2000   // Start first change at 2s (offset for unbalanced timing)
    };
    
    const images = document.querySelectorAll('[data-slideshow]');
    
    images.forEach(img => {
        const slideshowName = img.dataset.slideshow;
        const imageList = slideshows[slideshowName];
        const initialDelay = slideshowDelays[slideshowName] || 5000;
        
        if (imageList && imageList.length > 1) {
            let currentIndex = 0;
            
            // Set initial delayed start
            setTimeout(() => {
                // First change
                currentIndex = (currentIndex + 1) % imageList.length;
                img.style.transition = 'opacity 0.3s ease';
                img.style.opacity = '0.5';
                
                setTimeout(() => {
                    img.src = imageList[currentIndex];
                    img.style.opacity = '1';
                }, 150);
                
                // Then set regular interval for subsequent changes
                setInterval(() => {
                    currentIndex = (currentIndex + 1) % imageList.length;
                    img.style.transition = 'opacity 0.3s ease';
                    img.style.opacity = '0.5';
                    
                    setTimeout(() => {
                        img.src = imageList[currentIndex];
                        img.style.opacity = '1';
                    }, 150);
                }, 5000);
            }, initialDelay);
        }
    });
});

// PolanchBot - simple rule-based chatbot
document.addEventListener('DOMContentLoaded', () => {
    const chatbotWidget = document.getElementById('chatbot-widget');
    const chatbotHeader = document.getElementById('chatbot-header');
    const chatbotBody = document.getElementById('chatbot-body');
    const chatbotMessages = document.getElementById('chatbot-messages');
    const chatbotForm = document.getElementById('chatbot-form');
    const chatbotInput = document.getElementById('chatbot-input');
    const chatbotLink = document.getElementById('chatbot-link');
    const navChatbotBtn = document.querySelector('.top-toggles .toggle-btn:has(.app-mode[src*="chatbot"])');

    if (!chatbotWidget || !chatbotHeader || !chatbotBody || !chatbotMessages || !chatbotForm || !chatbotInput) {
        return;
    }

    function openChatbot() {
        chatbotWidget.classList.add('active');
        setTimeout(() => chatbotInput.focus(), 120);
    }

    function closeChatbot() {
        chatbotWidget.classList.remove('active');
    }

    function addMessage(text, sender = 'bot') {
        const message = document.createElement('div');
        message.className = `chatbot-message ${sender}`;
        message.textContent = text;
        chatbotMessages.appendChild(message);
        requestAnimationFrame(() => {
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        });
    }

    function buildReply(userText) {
        const text = userText.toLowerCase();

        // Specific company/role questions
        if (text.includes('eksperto')) {
            return 'At Eksperto Team (Oct 2023 - Jan 2024), John was a Junior Developer Intern. He was trained in Laravel Framework, worked with AGILE structure and different SDLC approaches, and designed a prototype of an admin page using Laravel, Node.js, and Tailwind.';
        }

        if (text.includes('ei instrumentation') || text.includes('ei instr')) {
            return 'At EI Instrumentation and Industrial Automation Technical Services (Apr 2025 - Jan 2026), John worked as an IT Assistant Personnel. He acted as an IT Support Technician troubleshooting hardware and software issues for employees, and documented technical issues while preparing reports for the IT supervisor.';
        }

        if (text.includes('csu') || text.includes('cagayan state')) {
            return 'At Cagayan State University, CICS (Jun 2023 - Dec 2023), John worked as IT Faculty Staff during his OJT. He became part of the CICS family, worked as a staff during events, and designed and published the front-end of the organization\'s website.';
        }

        if (text.includes('cagelco') || text.includes('electric cooperative')) {
            return 'At Cagayan II Electric Cooperative (Jun 2019 - Feb 2020), John worked in Front Desk Customer Service. He acted as a frontline customer service representative handling complaints from both cooperative members and uncooperative consumers.';
        }

        // Projects
        if (text.includes('project') || text.includes('student portal') || text.includes('wholesale')) {
            return 'John has 2 featured projects: 1) Student Portal (https://cicsportal.csuaparri.net/) - built with the Eksperto team using Laravel, Node.js, and Tailwind for CSU\'s CICS dept. 2) Wholesale System for Tshirt Business - built in 1 day as a personal challenge using Laravel and PostgreSQL.';
        }

        // Work experience (general)
        if (text.includes('work') || text.includes('job') || text.includes('experience') || text.includes('position') || text.includes('employed')) {
            return 'John\'s work: (1) IT Assistant at EI Instrumentation (Apr 2025-Jan 2026) - troubleshot hardware/software. (2) Junior Dev at Eksperto (Oct 2023-Jan 2024) - Laravel. (3) IT Staff at CSU (Jun-Dec 2023) - web design. (4) Customer Service at CAGELCO (Jun 2019-Feb 2020).';
        }

        // Tech/Skills
        if (text.includes('skill') || text.includes('tech') || text.includes('technology') || text.includes('stack') || text.includes('language')) {
            return 'John\'s tech stack: Backend (Laravel, PHP), Frontend (JavaScript, HTML5, CSS, Tailwind), Databases (MySQL, PostgreSQL), Tools (Node.js, Docker). He knows AGILE and SDLC methodologies too.';
        }

        // Education
        if (text.includes('education') || text.includes('school') || text.includes('university') || text.includes('degree') || text.includes('studied') || text.includes('ama')) {
            return 'John\'s education: Masters in IT (Cagayan State University, 2025-Present), BS in IT (AMA Philippines, 2021-2025), High School (St. Paul School of Aparri, 2014-2020).';
        }

        // About John
        if (text.includes('who') || text.includes('about') || text.includes('background') || text.includes('age') || text.includes('john')) {
            return 'John Lloyd Olipani is a 24-year-old Filipino web developer and freelancer based in the Philippines. He\'s actively looking for clients and startup teams to work with.';
        }

        // Contact
        if (text.includes('contact') || text.includes('email') || text.includes('hire') || text.includes('reach')) {
            return 'You can reach John through the Contact page in the top navigation menu. He\'s open to freelance work and startup opportunities!';
        }

        // Resume
        if (text.includes('resume') || text.includes('cv') || text.includes('download')) {
            return 'John\'s resume is available for download from the Resume button at the top of the portfolio.';
        }

        // Greeting
        if (text.includes('hello') || text.includes('hi') || text.includes('hey') || text.includes('greet')) {
            return 'Hi! I\'m PolanchBot 👋 Ask me about John\'s projects, work experience, skills, education, or how to contact him!';
        }

        return 'Good question! I can help with: projects, work experience, skills/tech stack, education, background, contact, or resume. What would you like to know?';
    }

    async function getAiReply(userText) {
        const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');

        if (!csrfToken) {
            return buildReply(userText);
        }

        try {
            const response = await fetch('/api/chatbot/message', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-CSRF-TOKEN': csrfToken
                },
                body: JSON.stringify({ message: userText })
            });

            if (!response.ok) {
                return buildReply(userText);
            }

            const data = await response.json();

            if (!data?.reply || typeof data.reply !== 'string') {
                return buildReply(userText);
            }

            return data.reply;
        } catch {
            return buildReply(userText);
        }
    }

    if (!chatbotMessages.dataset.booted) {
        addMessage('Hi! I\'m PolanchBot 👋 Ask me anything about John\'s portfolio.', 'bot');
        chatbotMessages.dataset.booted = '1';
    }

    chatbotHeader.style.cursor = 'pointer';
    chatbotHeader.addEventListener('click', () => {
        chatbotWidget.classList.toggle('active');
        if (chatbotWidget.classList.contains('active')) {
            setTimeout(() => chatbotInput.focus(), 120);
        }
    });

    window.addEventListener('mousedown', (event) => {
        if (!chatbotWidget.contains(event.target)) {
            closeChatbot();
        }
    });

    if (chatbotLink) {
        chatbotLink.addEventListener('click', (event) => {
            event.preventDefault();
            openChatbot();
        });
    }

    if (navChatbotBtn) {
        navChatbotBtn.addEventListener('click', () => {
            openChatbot();
        });
    }

    chatbotForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        const userText = chatbotInput.value.trim();

        if (!userText) {
            return;
        }

        addMessage(userText, 'user');
        chatbotInput.value = '';
        chatbotInput.disabled = true;

        // Show loading indicator
        const loadingMsg = document.createElement('div');
        loadingMsg.className = 'chatbot-message bot chatbot-loading';
        loadingMsg.textContent = 'Generating response...';
        chatbotMessages.appendChild(loadingMsg);
        requestAnimationFrame(() => {
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        });

        const reply = await getAiReply(userText);
        
        // Remove loading message
        loadingMsg.remove();
        
        addMessage(reply, 'bot');
        chatbotInput.disabled = false;
        chatbotInput.focus();
    });
});