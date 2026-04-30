        // Console Greeting
        console.log('%c Welcome to my portfolio! ', 'background: #00d4ff; color: #0a0a0f; font-size: 16px; font-weight: bold; padding: 10px; border-radius: 5px;');
        console.log('%c Interested in collaboration? Check out the contact form! ', 'background: #ff00ff; color: white; font-size: 14px; padding: 8px; border-radius: 5px;');

        // Theme Management
        class ThemeManager {
            constructor() {
                this.themeToggle = document.querySelector('.theme-toggle');
                this.currentTheme = localStorage.getItem('theme') || 'dark';
                this.init();
            }

            init() {
                this.setTheme(this.currentTheme);
                this.themeToggle.addEventListener('click', () => this.toggleTheme());
            }

            setTheme(theme) {
                document.documentElement.setAttribute('data-theme', theme);
                this.currentTheme = theme;
                localStorage.setItem('theme', theme);
                this.updateIcon();
            }

            toggleTheme() {
                const newTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
                this.setTheme(newTheme);
            }

            updateIcon() {
                const icon = this.themeToggle.querySelector('i');
                icon.className = this.currentTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
            }
        }

        // Custom Cursor
        class CustomCursor {
            constructor() {
                this.cursor = document.querySelector('.cursor');
                this.mousePos = { x: 0, y: 0 };
                this.cursorPos = { x: 0, y: 0 };
                this.isMobile = window.matchMedia('(max-width: 480px)').matches || 'ontouchstart' in window;
                
                if (!this.isMobile) {
                    this.init();
                } else {
                    // Hide cursor on mobile
                    if (this.cursor) {
                        this.cursor.style.display = 'none';
                    }
                    document.body.style.cursor = 'auto';
                }
            }

            init() {
                this.bindEvents();
                this.animate();
            }

            bindEvents() {
                document.addEventListener('mousemove', (e) => {
                    this.mousePos.x = e.clientX;
                    this.mousePos.y = e.clientY;
                });

                document.addEventListener('mousedown', () => {
                    this.cursor.style.transform = 'scale(0.8)';
                });

                document.addEventListener('mouseup', () => {
                    this.cursor.style.transform = 'scale(1)';
                });

                // Hover effects
                const hoverElements = document.querySelectorAll('a, button, .project-card, .skill-item');
                hoverElements.forEach(element => {
                    element.addEventListener('mouseenter', () => {
                        this.cursor.classList.add('hover');
                    });
                    element.addEventListener('mouseleave', () => {
                        this.cursor.classList.remove('hover');
                    });
                });
            }

            animate() {
                // Direct cursor following with smooth CSS transitions
                this.cursorPos.x = this.mousePos.x;
                this.cursorPos.y = this.mousePos.y;

                this.cursor.style.left = (this.cursorPos.x - 17.5) + 'px';
                this.cursor.style.top = (this.cursorPos.y - 17.5) + 'px';

                requestAnimationFrame(() => this.animate());
            }
        }

        // Particle Background
        class ParticleBackground {
            constructor() {
                this.canvas = document.getElementById('particles-canvas');
                this.ctx = this.canvas.getContext('2d');
                this.particles = [];
                this.mousePos = { x: 0, y: 0 };
                this.isMobile = window.matchMedia('(max-width: 768px)').matches;
                this.init();
            }

            init() {
                this.resize();
                this.createParticles();
                this.bindEvents();
                this.animate();
            }

            resize() {
                this.canvas.width = window.innerWidth;
                this.canvas.height = window.innerHeight;
                this.isMobile = window.matchMedia('(max-width: 768px)').matches;
            }

            createParticles() {
                this.particles = []; // Clear existing particles
                // Reduce particle count on mobile for better performance
                const particleCount = this.isMobile 
                    ? Math.floor((this.canvas.width * this.canvas.height) / 30000) 
                    : Math.floor((this.canvas.width * this.canvas.height) / 15000);
                    
                for (let i = 0; i < particleCount; i++) {
                    this.particles.push({
                        x: Math.random() * this.canvas.width,
                        y: Math.random() * this.canvas.height,
                        size: Math.random() * 2 + 1,
                        speedX: (Math.random() - 0.5) * 0.5,
                        speedY: (Math.random() - 0.5) * 0.5,
                        opacity: Math.random() * 0.5 + 0.2
                    });
                }
            }

            bindEvents() {
                window.addEventListener('resize', () => {
                    this.resize();
                    this.createParticles();
                });
                
                if (!this.isMobile) {
                    document.addEventListener('mousemove', (e) => {
                        this.mousePos.x = e.clientX;
                        this.mousePos.y = e.clientY;
                    });
                }
            }

            animate() {
                this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

                this.particles.forEach(particle => {
                    // Mouse interaction only on desktop
                    if (!this.isMobile) {
                        const dx = this.mousePos.x - particle.x;
                        const dy = this.mousePos.y - particle.y;
                        const distance = Math.sqrt(dx * dx + dy * dy);
                        
                        if (distance < 100) {
                            const force = (100 - distance) / 100;
                            particle.x -= (dx / distance) * force * 2;
                            particle.y -= (dy / distance) * force * 2;
                        }
                    }

                    // Update position
                    particle.x += particle.speedX;
                    particle.y += particle.speedY;

                    // Wrap around edges
                    if (particle.x < 0) particle.x = this.canvas.width;
                    if (particle.x > this.canvas.width) particle.x = 0;
                    if (particle.y < 0) particle.y = this.canvas.height;
                    if (particle.y > this.canvas.height) particle.y = 0;

                    // Draw particle
                    this.ctx.beginPath();
                    this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                    this.ctx.fillStyle = `rgba(0, 212, 255, ${particle.opacity})`;
                    this.ctx.fill();
                });

                // Draw connections (fewer on mobile)
                const connectionDistance = this.isMobile ? 80 : 120;
                this.particles.forEach((particle, i) => {
                    this.particles.slice(i + 1).forEach(otherParticle => {
                        const dx = particle.x - otherParticle.x;
                        const dy = particle.y - otherParticle.y;
                        const distance = Math.sqrt(dx * dx + dy * dy);

                        if (distance < connectionDistance) {
                            this.ctx.beginPath();
                            this.ctx.moveTo(particle.x, particle.y);
                            this.ctx.lineTo(otherParticle.x, otherParticle.y);
                            this.ctx.strokeStyle = `rgba(0, 212, 255, ${0.2 * (1 - distance / connectionDistance)})`;
                            this.ctx.lineWidth = 0.5;
                            this.ctx.stroke();
                        }
                    });
                });

                requestAnimationFrame(() => this.animate());
            }
        }

        // Typing Effect
        class TypingEffect {
            constructor() {
                this.element = document.querySelector('.typing-text-content');
                this.texts = [
                    'Building blazing fast web apps',
                    'Pixel-perfect interfaces',
                    'Senior Dev ready for challenges',
                    'Creating exceptional user experiences'
                ];
                this.textIndex = 0;
                this.charIndex = 0;
                this.isDeleting = false;
                this.init();
            }

            init() {
                this.type();
            }

            type() {
                const currentText = this.texts[this.textIndex];
                
                if (this.isDeleting) {
                    this.element.textContent = currentText.substring(0, this.charIndex - 1);
                    this.charIndex--;
                } else {
                    this.element.textContent = currentText.substring(0, this.charIndex + 1);
                    this.charIndex++;
                }

                let typeSpeed = 100;

                if (this.isDeleting) {
                    typeSpeed /= 2;
                }

                if (!this.isDeleting && this.charIndex === currentText.length) {
                    typeSpeed = 2000;
                    this.isDeleting = true;
                } else if (this.isDeleting && this.charIndex === 0) {
                    this.isDeleting = false;
                    this.textIndex = (this.textIndex + 1) % this.texts.length;
                    typeSpeed = 500;
                }

                setTimeout(() => this.type(), typeSpeed);
            }
        }

        // Scroll Animations
        class ScrollAnimations {
            constructor() {
                this.elements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in');
                this.header = document.querySelector('header');
                this.backToTop = document.getElementById('backToTop');
                this.init();
            }

            init() {
                this.bindEvents();
                this.checkElements();
            }

            bindEvents() {
                window.addEventListener('scroll', () => {
                    this.checkElements();
                    this.updateHeader();
                    this.updateBackToTop();
                });
            }

            checkElements() {
                this.elements.forEach(element => {
                    const elementTop = element.getBoundingClientRect().top;
                    const elementBottom = element.getBoundingClientRect().bottom;
                    const windowHeight = window.innerHeight;

                    if (elementTop < windowHeight && elementBottom > 0) {
                        element.classList.add('visible');
                    }
                });
            }

            updateHeader() {
                if (window.scrollY > 50) {
                    this.header.classList.add('scrolled');
                } else {
                    this.header.classList.remove('scrolled');
                }
            }

            updateBackToTop() {
                if (window.scrollY > 300) {
                    this.backToTop.classList.add('visible');
                } else {
                    this.backToTop.classList.remove('visible');
                }
            }
        }

        // Navigation
        class Navigation {
            constructor() {
                this.navLinks = document.querySelectorAll('.nav-link');
                this.mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
                this.navLinksContainer = document.querySelector('.nav-links');
                this.init();
            }

            init() {
                this.bindEvents();
                this.updateActiveLink();
            }

            bindEvents() {
                // Smooth scrolling for navigation links
                this.navLinks.forEach(link => {
                    link.addEventListener('click', (e) => {
                        e.preventDefault();
                        const targetId = link.getAttribute('href');
                        const targetSection = document.querySelector(targetId);
                        
                        if (targetSection) {
                            targetSection.scrollIntoView({ behavior: 'smooth' });
                        }
                        
                        // Close mobile menu
                        this.navLinksContainer.classList.remove('active');
                        
                        // Update icon
                        const icon = this.mobileMenuToggle.querySelector('i');
                        if (icon) {
                            icon.className = 'fas fa-bars';
                        }
                    });
                });

                // Mobile menu toggle
                this.mobileMenuToggle.addEventListener('click', () => {
                    this.navLinksContainer.classList.toggle('active');
                    
                    // Toggle icon
                    const icon = this.mobileMenuToggle.querySelector('i');
                    if (this.navLinksContainer.classList.contains('active')) {
                        icon.className = 'fas fa-times';
                    } else {
                        icon.className = 'fas fa-bars';
                    }
                });

                // Close menu when clicking outside
                document.addEventListener('click', (e) => {
                    if (!e.target.closest('nav') && this.navLinksContainer.classList.contains('active')) {
                        this.navLinksContainer.classList.remove('active');
                        const icon = this.mobileMenuToggle.querySelector('i');
                        if (icon) {
                            icon.className = 'fas fa-bars';
                        }
                    }
                });

                // Close menu on escape key
                document.addEventListener('keydown', (e) => {
                    if (e.key === 'Escape' && this.navLinksContainer.classList.contains('active')) {
                        this.navLinksContainer.classList.remove('active');
                        const icon = this.mobileMenuToggle.querySelector('i');
                        if (icon) {
                            icon.className = 'fas fa-bars';
                        }
                    }
                });

                // Update active link on scroll
                window.addEventListener('scroll', () => this.updateActiveLink());

                // Back to top
                document.getElementById('backToTop').addEventListener('click', () => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                });
            }

            updateActiveLink() {
                const sections = document.querySelectorAll('section');
                const scrollPos = window.scrollY + 100;

                sections.forEach(section => {
                    const top = section.offsetTop;
                    const height = section.offsetHeight;
                    const id = section.getAttribute('id');

                    if (scrollPos >= top && scrollPos < top + height) {
                        this.navLinks.forEach(link => {
                            link.classList.remove('active');
                            if (link.getAttribute('href') === `#${id}`) {
                                link.classList.add('active');
                            }
                        });
                    }
                });
            }
        }

        // Skills Animation
        class SkillsAnimation {
            constructor() {
                this.skillBars = document.querySelectorAll('.skill-progress-bar');
                this.animated = false;
                this.init();
            }

            init() {
                this.bindEvents();
            }

            bindEvents() {
                window.addEventListener('scroll', () => {
                    if (!this.animated) {
                        this.checkSkills();
                    }
                });
            }

            checkSkills() {
                const skillsSection = document.getElementById('skills');
                const sectionTop = skillsSection.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;

                if (sectionTop < windowHeight) {
                    this.animateSkills();
                    this.animated = true;
                }
            }

            animateSkills() {
                this.skillBars.forEach(bar => {
                    const skill = bar.getAttribute('data-skill');
                    setTimeout(() => {
                        bar.style.width = skill + '%';
                    }, 200);
                });
            }
        }

        // Counter Animation
        class CounterAnimation {
            constructor() {
                this.counters = document.querySelectorAll('.stat-number');
                this.animated = false;
                this.init();
            }

            init() {
                this.bindEvents();
            }

            bindEvents() {
                window.addEventListener('scroll', () => {
                    if (!this.animated) {
                        this.checkCounters();
                    }
                });
            }

            checkCounters() {
                const aboutSection = document.getElementById('about');
                const sectionTop = aboutSection.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;

                if (sectionTop < windowHeight) {
                    this.animateCounters();
                    this.animated = true;
                }
            }

            animateCounters() {
                this.counters.forEach(counter => {
                    const target = parseInt(counter.getAttribute('data-count'));
                    const duration = 2000;
                    const increment = target / (duration / 16);
                    let current = 0;

                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            counter.textContent = Math.ceil(current);
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target + '+';
                        }
                    };

                    updateCounter();
                });
            }
        }

        // Project Filter
        class ProjectFilter {
            constructor() {
                this.filterButtons = document.querySelectorAll('.filter-btn');
                this.projectCards = document.querySelectorAll('.project-card');
                this.init();
            }

            init() {
                this.bindEvents();
            }

            bindEvents() {
                this.filterButtons.forEach(button => {
                    button.addEventListener('click', () => {
                        const filter = button.getAttribute('data-filter');
                        this.filterProjects(filter);
                        this.updateActiveButton(button);
                    });
                });
            }

            filterProjects(filter) {
                this.projectCards.forEach(card => {
                    const categories = card.getAttribute('data-category').split(' ');
                    
                    if (filter === 'all' || categories.includes(filter)) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 10);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            }

            updateActiveButton(activeButton) {
                this.filterButtons.forEach(button => {
                    button.classList.remove('active');
                });
                activeButton.classList.add('active');
            }
        }

        // Testimonials Carousel
        class TestimonialsCarousel {
            constructor() {
                this.slides = document.querySelectorAll('.testimonial-slide');
                this.dots = document.querySelectorAll('.dot');
                this.currentSlide = 0;
                this.autoPlayInterval = null;
                this.touchStartX = 0;
                this.touchEndX = 0;
                this.init();
            }

            init() {
                this.bindEvents();
                this.startAutoPlay();
            }

            bindEvents() {
                this.dots.forEach(dot => {
                    dot.addEventListener('click', () => {
                        const slideIndex = parseInt(dot.getAttribute('data-slide'));
                        this.goToSlide(slideIndex);
                        this.resetAutoPlay();
                    });
                });

                // Touch/swipe support for mobile
                const container = document.querySelector('.testimonials-container');
                if (container) {
                    container.addEventListener('touchstart', (e) => {
                        this.touchStartX = e.changedTouches[0].screenX;
                    }, { passive: true });

                    container.addEventListener('touchend', (e) => {
                        this.touchEndX = e.changedTouches[0].screenX;
                        this.handleSwipe();
                    }, { passive: true });
                }
            }

            handleSwipe() {
                const swipeThreshold = 50;
                const diff = this.touchStartX - this.touchEndX;

                if (Math.abs(diff) > swipeThreshold) {
                    if (diff > 0) {
                        // Swipe left - next slide
                        this.nextSlide();
                    } else {
                        // Swipe right - previous slide
                        this.prevSlide();
                    }
                    this.resetAutoPlay();
                }
            }

            goToSlide(slideIndex) {
                this.slides[this.currentSlide].classList.remove('active');
                this.dots[this.currentSlide].classList.remove('active');
                
                this.currentSlide = slideIndex;
                
                this.slides[this.currentSlide].classList.add('active');
                this.dots[this.currentSlide].classList.add('active');
            }

            nextSlide() {
                const nextSlide = (this.currentSlide + 1) % this.slides.length;
                this.goToSlide(nextSlide);
            }

            prevSlide() {
                const prevSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
                this.goToSlide(prevSlide);
            }

            startAutoPlay() {
                this.autoPlayInterval = setInterval(() => this.nextSlide(), 5000);
            }

            resetAutoPlay() {
                clearInterval(this.autoPlayInterval);
                this.startAutoPlay();
            }
        }

        // Contact Form
        class ContactForm {
            constructor() {
                this.form = document.getElementById('contactForm');
                this.successMessage = document.getElementById('successMessage');
                this.init();
            }

            init() {
                this.bindEvents();
                this.loadDraft();
            }

            bindEvents() {
                this.form.addEventListener('submit', (e) => this.handleSubmit(e));
                
                // Real-time validation
                this.form.querySelectorAll('input, textarea').forEach(field => {
                    field.addEventListener('blur', () => this.validateField(field));
                    field.addEventListener('input', () => this.saveDraft());
                });
            }

            handleSubmit(e) {
                e.preventDefault();
                
                if (this.validateForm()) {
                    this.submitForm();
                }
            }

            validateForm() {
                let isValid = true;
                this.form.querySelectorAll('.form-group').forEach(group => {
                    const field = group.querySelector('input, textarea');
                    if (!this.validateField(field)) {
                        isValid = false;
                    }
                });
                return isValid;
            }

            validateField(field) {
                const formGroup = field.closest('.form-group');
                const value = field.value.trim();
                let isValid = true;

                formGroup.classList.remove('error');

                if (field.hasAttribute('required') && !value) {
                    isValid = false;
                } else if (field.type === 'email' && !this.isValidEmail(value)) {
                    isValid = false;
                } else if (field.id === 'message' && value.length < 10) {
                    isValid = false;
                }

                if (!isValid) {
                    formGroup.classList.add('error');
                }

                return isValid;
            }

            isValidEmail(email) {
                return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
            }

            submitForm() {
                const submitBtn = this.form.querySelector('.submit-btn');
                const btnText = submitBtn.querySelector('.btn-text');
                
                // Show loading state
                submitBtn.disabled = true;
                btnText.innerHTML = '<span class="loading"></span> Sending...';

                // Simulate form submission
                setTimeout(() => {
                    console.log('Form submitted:', {
                        name: this.form.name.value,
                        email: this.form.email.value,
                        subject: this.form.subject.value,
                        message: this.form.message.value
                    });

                    // Reset form
                    this.form.reset();
                    localStorage.removeItem('contactFormDraft');

                    // Show success message
                    this.showSuccessMessage();

                    // Reset button
                    submitBtn.disabled = false;
                    btnText.textContent = 'Send Message';
                }, 2000);
            }

            showSuccessMessage() {
                this.successMessage.classList.add('show');
                setTimeout(() => {
                    this.successMessage.classList.remove('show');
                }, 3000);
            }

            saveDraft() {
                const formData = {
                    name: this.form.name.value,
                    email: this.form.email.value,
                    subject: this.form.subject.value,
                    message: this.form.message.value
                };
                localStorage.setItem('contactFormDraft', JSON.stringify(formData));
            }

            loadDraft() {
                const draft = localStorage.getItem('contactFormDraft');
                if (draft) {
                    const formData = JSON.parse(draft);
                    this.form.name.value = formData.name || '';
                    this.form.email.value = formData.email || '';
                    this.form.subject.value = formData.subject || '';
                    this.form.message.value = formData.message || '';
                }
            }
        }

        // Download Resume
        class ResumeDownloader {
            constructor() {
                this.button = document.getElementById('download-resume');
                this.init();
            }

            init() {
                this.bindEvents();
            }

            bindEvents() {
                this.button.addEventListener('click', () => this.downloadResume());
            }

            downloadResume() {
                // Create a simple PDF content (in real app, this would be a real PDF)
                const resumeContent = `
                    Taqveem - Frontend Web Developer & UI/UX Designer Resume
                    
                    Experience:
                    - Frontend Web Developer & UI/UX Designer (2022-Present)
                    - 2+ Years Professional Experience
                    - 100+ Projects Completed
                    
                    Skills:
                    - JavaScript/TypeScript, HTML5, CSS3
                    - Figma, UI/UX Design, Responsive Design
                    - Modern Frontend Development
                    
                    Expertise:
                    - Pixel-perfect, responsive web interfaces
                    - User-centric design and seamless UX
                    - Clean, maintainable code
                    - Figma prototyping to full implementation
                    
                    Contact:
                    - Email: taqveem@example.com
                    - Portfolio: taqveem.dev
                `;

                // Create blob and download
                const blob = new Blob([resumeContent], { type: 'text/plain' });
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'Taqveem_Resume.txt';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                window.URL.revokeObjectURL(url);

                console.log('Resume downloaded!');
            }
        }

        // Page Loader - Senior Developer Theme
        class PageLoader {
            constructor() {
                this.loader = document.getElementById('pageLoader');
                this.progressBar = document.getElementById('loaderProgressBar');
                this.percentage = document.getElementById('loaderPercentage');
                this.status = document.getElementById('loaderStatus');
                this.codeElement = document.getElementById('loaderCode');
                this.particlesContainer = document.getElementById('loaderParticles');
                this.progress = 0;
                this.codeLines = [
                    '<span class="keyword">const</span> <span class="function">initPortfolio</span> = () => {',
                    '  <span class="keyword">return</span> <span class="string">"Hello World"</span>;',
                    '};',
                    '<span class="keyword">await</span> <span class="function">loadExperience</span>();',
                    '<span class="keyword">const</span> developer = {',
                    '  <span class="string">name</span>: <span class="string">"Taqveem"</span>,',
                    '  <span class="string">role</span>: <span class="string">"Frontend Developer"</span>',
                    '};'
                ];
                this.currentLine = 0;
                this.currentChar = 0;
                this.init();
            }

            init() {
                this.createParticles();
                this.typeCode();
                this.simulateLoading();
            }

            createParticles() {
                for (let i = 0; i < 50; i++) {
                    const particle = document.createElement('div');
                    particle.className = 'loader-particle';
                    particle.style.left = Math.random() * 100 + '%';
                    particle.style.animationDelay = Math.random() * 4 + 's';
                    particle.style.animationDuration = (3 + Math.random() * 2) + 's';
                    this.particlesContainer.appendChild(particle);
                }
            }

            typeCode() {
                if (this.currentLine < this.codeLines.length) {
                    const line = this.codeLines[this.currentLine];
                    if (this.currentChar < line.length) {
                        this.codeElement.innerHTML = this.codeLines.slice(0, this.currentLine).join('<br>') + 
                            '<br>' + line.substring(0, this.currentChar + 1) + '<span class="cursor-blink">|</span>';
                        this.currentChar++;
                        setTimeout(() => this.typeCode(), 30 + Math.random() * 20);
                    } else {
                        this.currentLine++;
                        this.currentChar = 0;
                        setTimeout(() => this.typeCode(), 200);
                    }
                } else {
                    this.codeElement.innerHTML = this.codeLines.join('<br>');
                }
            }

            simulateLoading() {
                const statuses = [
                    'Loading assets...',
                    'Initializing components...',
                    'Setting up animations...',
                    'Optimizing performance...',
                    'Ready to launch!'
                ];
                let statusIndex = 0;

                const interval = setInterval(() => {
                    this.progress += Math.random() * 8;
                    if (this.progress >= 100) {
                        this.progress = 100;
                        clearInterval(interval);
                        this.status.textContent = statuses[statuses.length - 1];
                        setTimeout(() => this.hideLoader(), 800);
                    }
                    
                    if (statusIndex < statuses.length && this.progress > (statusIndex + 1) * 20) {
                        this.status.textContent = statuses[statusIndex];
                        statusIndex++;
                    }
                    
                    this.updateProgress();
                }, 100);
            }

            updateProgress() {
                this.progressBar.style.width = this.progress + '%';
                this.percentage.textContent = Math.floor(this.progress) + '%';
            }

            hideLoader() {
                this.loader.classList.add('hidden');
                // Initialize other components after loader
                setTimeout(() => {
                    new ThemeManager();
                    new CustomCursor();
                    new ParticleBackground();
                    new TypingEffect();
                    new ScrollAnimations();
                    new Navigation();
                    new SkillsAnimation();
                    new CounterAnimation();
                    new ProjectFilter();
                    new TestimonialsCarousel();
                    new ContactForm();
                    new ResumeDownloader();

                    // Add initial animations
                    document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in').forEach(el => {
                        el.classList.add('visible');
                    });
                }, 500);
            }
        }

        // Initialize everything when DOM is loaded
        document.addEventListener('DOMContentLoaded', () => {
            new PageLoader();
        });

        // Handle print styles
        window.addEventListener('beforeprint', () => {
            document.body.style.cursor = 'auto';
        });

        window.addEventListener('afterprint', () => {
            document.body.style.cursor = 'none';
        });