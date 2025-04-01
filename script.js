// Preloader functionality
document.addEventListener('DOMContentLoaded', function() {
    const preloader = document.querySelector('.preloader');
    const menuButton = document.querySelector('.menu-button');
    const nav = document.querySelector('nav');
    
    // Hide preloader with smoother transition
    window.addEventListener('load', function() {
        setTimeout(function() {
            preloader.style.opacity = '0';
            setTimeout(function() {
                preloader.style.display = 'none';
            }, 800);
        }, 1500);
    });

    // Mobile menu toggle
    if (menuButton) {
        menuButton.addEventListener('click', function() {
            this.classList.toggle('active');
            nav.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });
    }

    // Navigation functionality with mobile menu handling
    const navLinks = document.querySelectorAll('nav ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                // Close mobile menu if open
                if (menuButton && menuButton.classList.contains('active')) {
                    menuButton.classList.remove('active');
                    nav.classList.remove('active');
                    document.body.classList.remove('menu-open');
                }
                // Smooth scroll to target
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Enhanced form validation
    const signupForm = document.querySelector('#signupForm');
    if (signupForm) {
        const formInputs = signupForm.querySelectorAll('input');
        const errorMessages = {
            name: 'Please enter your full name',
            email: 'Please enter a valid email address',
            password: 'Password must be at least 6 characters long'
        };

        formInputs.forEach(input => {
            input.addEventListener('input', function() {
                validateInput(this);
            });
        });

        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            let isValid = true;

            formInputs.forEach(input => {
                if (!validateInput(input)) {
                    isValid = false;
                }
            });

            if (isValid) {
                // Here you would typically send data to server
                const successMessage = document.createElement('div');
                successMessage.className = 'success-message';
                successMessage.textContent = 'Account created successfully!';
                this.appendChild(successMessage);
                this.reset();
                setTimeout(() => successMessage.remove(), 3000);
            }
        });

        function validateInput(input) {
            const errorElement = input.parentElement.querySelector('.error-message') || 
                               document.createElement('div');
            errorElement.className = 'error-message';
            let isValid = true;

            switch(input.id) {
                case 'email':
                    isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value);
                    break;
                case 'password':
                    isValid = input.value.length >= 6;
                    break;
                case 'name':
                    isValid = input.value.trim().length > 0;
                    break;
            }

            if (!isValid) {
                errorElement.textContent = errorMessages[input.id];
                if (!input.parentElement.querySelector('.error-message')) {
                    input.parentElement.appendChild(errorElement);
                }
            } else {
                errorElement.remove();
            }

            return isValid;
        }
    }

    // Enhanced profile card interactions
    const profileCards = document.querySelectorAll('.profile-card');
    const profilePreview = document.querySelector('.profile-preview');
    
    profileCards.forEach(card => {
        card.addEventListener('click', function() {
            const profileId = this.getAttribute('data-profile-id');
            if (profilePreview) {
                profilePreview.classList.add('active');
                document.body.style.overflow = 'hidden';
                
                // Animate preview entrance
                profilePreview.style.transform = 'translateX(0)';
                profilePreview.style.opacity = '1';
            }
        });
    });

    // Enhanced close preview functionality
    const closePreview = document.querySelector('.close-preview');
    if (closePreview && profilePreview) {
        closePreview.addEventListener('click', function() {
            profilePreview.style.transform = 'translateX(100%)';
            profilePreview.style.opacity = '0';
            document.body.style.overflow = '';
            
            setTimeout(() => {
                profilePreview.classList.remove('active');
            }, 300);
        });

        // Close preview on outside click
        profilePreview.addEventListener('click', function(e) {
            if (e.target === this) {
                closePreview.click();
            }
        });

        // Close preview on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && profilePreview.classList.contains('active')) {
                closePreview.click();
            }
        });
    }
});

// Heartbeat animation for loader
const style = document.createElement('style');
style.innerHTML = `
    @keyframes heartbeat {
        0% { transform: rotate(45deg) scale(1); }
        25% { transform: rotate(45deg) scale(1.1); }
        50% { transform: rotate(45deg) scale(1); }
        75% { transform: rotate(45deg) scale(1.1); }
        100% { transform: rotate(45deg) scale(1); }
    }
`;
document.head.appendChild(style);

document.addEventListener('DOMContentLoaded', function() {
    // Preloader
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        window.addEventListener('load', function() {
            setTimeout(function() {
                preloader.classList.add('hidden');
            }, 1500);
        });
    }
    
    // Mobile Menu Toggle
    const mobileMenuButton = document.querySelector('.mobile-menu-button');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuButton && navLinks) {
        mobileMenuButton.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
        });
    }
    
    // Header Scroll Effect
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
    
    // Smooth Scroll for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Close mobile menu if open
            if (mobileMenuButton && mobileMenuButton.classList.contains('active')) {
                mobileMenuButton.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.classList.remove('no-scroll');
            }
            
            const targetId = this.getAttribute('href');
            
            // Handle modal links differently
            if (targetId.includes('modal')) {
                openModal(targetId.substring(1));
                return;
            }
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Modal Functionality
    function openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
            document.body.classList.add('no-scroll');
        }
    }
    
    function closeModal(modal) {
        modal.classList.remove('active');
        document.body.classList.remove('no-scroll');
    }
    
    // Setup modal close buttons
    document.querySelectorAll('.close-modal').forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            closeModal(modal);
        });
    });
    
    // Close modal when clicking outside content
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal(this);
            }
        });
    });
    
    // Close modal on escape key press
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal.active').forEach(modal => {
                closeModal(modal);
            });
        }
    });
    
    // Modal switching (e.g., login to signup)
    document.querySelectorAll('.modal-switch a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const currentModal = this.closest('.modal');
            const targetModalId = this.getAttribute('href').substring(1);
            const targetModal = document.getElementById(targetModalId);
            
            closeModal(currentModal);
            setTimeout(() => {
                openModal(targetModalId);
            }, 300);
        });
    });
    
    // Create Account and Login buttons
    document.querySelectorAll('.cta-button.primary').forEach(button => {
        button.addEventListener('click', function() {
            openModal('signup-modal');
        });
    });
    
    document.querySelectorAll('.login-trigger').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            openModal('login-modal');
        });
    });
    
    // Form Validation
    function validateForm(form) {
        let valid = true;
        const inputs = form.querySelectorAll('input:not([type="checkbox"]):not([type="radio"])');
        
        inputs.forEach(input => {
            if (input.hasAttribute('required') && !input.value.trim()) {
                markInvalid(input, 'This field is required');
                valid = false;
            } else if (input.type === 'email' && input.value.trim()) {
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(input.value)) {
                    markInvalid(input, 'Please enter a valid email address');
                    valid = false;
                } else {
                    markValid(input);
                }
            } else if (input.type === 'password' && input.value.trim()) {
                if (input.value.length < 8) {
                    markInvalid(input, 'Password must be at least 8 characters');
                    valid = false;
                } else {
                    markValid(input);
                }
            } else {
                markValid(input);
            }
        });
        
        // Check terms checkbox for signup
        const termsCheckbox = form.querySelector('.terms input[type="checkbox"]');
        if (termsCheckbox && termsCheckbox.hasAttribute('required') && !termsCheckbox.checked) {
            const errorMessage = document.createElement('div');
            errorMessage.className = 'error-message';
            errorMessage.textContent = 'You must agree to the terms';
            
            // Only add if not already present
            if (!termsCheckbox.parentElement.querySelector('.error-message')) {
                termsCheckbox.parentElement.appendChild(errorMessage);
            }
            valid = false;
        } else if (termsCheckbox) {
            const existingError = termsCheckbox.parentElement.querySelector('.error-message');
            if (existingError) {
                existingError.remove();
            }
        }
        
        return valid;
    }
    
    function markInvalid(input, message) {
        input.classList.add('invalid');
        
        // Remove existing error message if present
        const existingError = input.parentElement.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        // Add new error message
        const errorMessage = document.createElement('div');
        errorMessage.className = 'error-message';
        errorMessage.textContent = message;
        input.parentElement.appendChild(errorMessage);
    }
    
    function markValid(input) {
        input.classList.remove('invalid');
        const existingError = input.parentElement.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
    }
    
    // Form Submission
    const loginForm = document.querySelector('.login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(this)) {
                // Here you would typically send data to the server
                // For demo, we'll just show a success message
                showFormSuccess(this, 'Login successful! Redirecting...');
            }
        });
    }
    
    const signupForm = document.querySelector('.signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(this)) {
                // Here you would typically send data to the server
                // For demo, we'll just show a success message
                showFormSuccess(this, 'Account created successfully! Redirecting...');
            }
        });
    }
    
    function showFormSuccess(form, message) {
        // Create success message
        const successMessage = document.createElement('div');
        successMessage.className = 'success-message';
        successMessage.textContent = message;
        
        // Hide form elements
        form.querySelectorAll('.form-group, button').forEach(el => {
            el.style.display = 'none';
        });
        
        // Add success message
        form.appendChild(successMessage);
        
        // Reset and close after delay
        setTimeout(() => {
            form.reset();
            form.querySelectorAll('.form-group, button').forEach(el => {
                el.style.display = '';
            });
            successMessage.remove();
            
            // Close modal
            const modal = form.closest('.modal');
            if (modal) {
                closeModal(modal);
            }
        }, 2000);
    }
    
    // Profile Interactions
    document.querySelectorAll('.profile-action.like').forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const profileCard = this.closest('.profile-card');
            if (profileCard) {
                this.classList.toggle('active');
                
                if (this.classList.contains('active')) {
                    // Visual feedback
                    const heart = document.createElement('div');
                    heart.className = 'floating-heart';
                    profileCard.appendChild(heart);
                    
                    setTimeout(() => {
                        heart.remove();
                    }, 1000);
                    
                    // Here you could send "like" data to server
                }
            }
        });
    });
    
    document.querySelectorAll('.profile-action.message').forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const profileCard = this.closest('.profile-card');
            if (profileCard) {
                const profileId = profileCard.getAttribute('data-profile-id');
                const profileName = profileCard.querySelector('h3').textContent;
                
                // For demo purposes, show a simple alert
                alert(`Starting chat with ${profileName}`);
                // In a real app, you would open a chat interface or redirect to messages
            }
        });
    });
    
    // Profile Card Click
    document.querySelectorAll('.profile-card').forEach(card => {
        card.addEventListener('click', function() {
            const profileId = this.getAttribute('data-profile-id');
            const profileName = this.querySelector('h3').textContent;
            
            // For demo purposes, show a simple alert
            alert(`Viewing full profile of ${profileName}`);
            // In a real app, you would open a detailed profile page or modal
        });
    });
    
    // Filter Range Slider
    const ageRange = document.getElementById('ageRange');
    const rangeValue = document.querySelector('.range-value');
    if (ageRange && rangeValue) {
        ageRange.addEventListener('input', function() {
            // For a single range slider
            rangeValue.textContent = `${this.value} years`;
            
            // For a dual range slider you would use something like:
            // rangeValue.textContent = `${this.value.split(',')[0]}-${this.value.split(',')[1]}`;
        });
    }
    
    // Animated Statistics (count-up effect)
    function animateStats() {
        document.querySelectorAll('.stat-number').forEach(stat => {
            const target = parseInt(stat.textContent.replace(/[^0-9]/g, ''));
            let current = 0;
            const increment = target / 50; // Divide by steps
            const duration = 2000; // ms
            const stepTime = duration / 50;
            
            const counter = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.textContent = stat.textContent; // Keep original formatting
                    clearInterval(counter);
                } else {
                    // Format with comma-separated thousands if needed
                    stat.textContent = Math.floor(current).toLocaleString() + (stat.textContent.includes('+') ? '+' : '');
                }
            }, stepTime);
        });
    }
    
    // Run stats animation when they come into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('hero-stats') || 
                    entry.target.classList.contains('success-stats')) {
                    animateStats();
                    observer.unobserve(entry.target);
                }
            }
        });
    }, { threshold: 0.5 });
    
    document.querySelectorAll('.hero-stats, .success-stats').forEach(stats => {
        observer.observe(stats);
    });
    
    // Testimonial Slider
    const dots = document.querySelectorAll('.testimonial-dots .dot');
    const prevBtn = document.querySelector('.testimonial-nav.prev');
    const nextBtn = document.querySelector('.testimonial-nav.next');
    
    if (dots.length && prevBtn && nextBtn) {
        let currentSlide = 0;
        const totalSlides = dots.length;
        
        function updateSlider() {
            // In a real app, you would show/hide testimonial cards here
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentSlide);
            });
        }
        
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentSlide = index;
                updateSlider();
            });
        });
        
        prevBtn.addEventListener('click', () => {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            updateSlider();
        });
        
        nextBtn.addEventListener('click', () => {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateSlider();
        });
    }
    
    // Tab Functionality for Discover Section
    const tabButtons = document.querySelectorAll('.tab-btn');
    if (tabButtons.length) {
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                const tabType = this.getAttribute('data-tab');
                
                // Update active tab button
                tabButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Here you would update the profile grid based on the selected tab
                // For demo, just show a message
                console.log(`Selected tab: ${tabType}`);
                // In a real app, you would fetch and display different profiles
            });
        });
    }
    
    // Load More Profiles Button
    const loadMoreBtn = document.querySelector('.load-more-btn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            // Show loading state
            this.textContent = 'Loading...';
            
            // Simulate loading delay
            setTimeout(() => {
                // Here you would fetch more profiles from the server
                // For demo, just show a message
                alert('More profiles would be loaded here');
                this.textContent = 'Show More Matches';
            }, 1500);
        });
    }
    
    // Initialize Canvas Animation for Hero Section (optional)
    const canvas = document.getElementById('particleCanvas');
    if (canvas) {
        initializeParticles();
    }
    
    function initializeParticles() {
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        const particles = [];
        const particleCount = 50;
        
        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 3 + 1,
                color: `rgba(255, 215, 0, ${Math.random() * 0.5 + 0.2})`,
                speedX: Math.random() * 1 - 0.5,
                speedY: Math.random() * 1 - 0.5
            });
        }
        
        function animate() {
            requestAnimationFrame(animate);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            particles.forEach(particle => {
                ctx.beginPath();
                ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
                ctx.fillStyle = particle.color;
                ctx.fill();
                
                particle.x += particle.speedX;
                particle.y += particle.speedY;
                
                if (particle.x < 0 || particle.x > canvas.width) {
                    particle.speedX = -particle.speedX;
                }
                
                if (particle.y < 0 || particle.y > canvas.height) {
                    particle.speedY = -particle.speedY;
                }
            });
        }
        
        animate();
        
        // Handle window resize
        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    }
    
    // Add floating hearts animation styles
    const style = document.createElement('style');
    style.innerHTML = `
        .floating-heart {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 50px;
            height: 50px;
            background: var(--color-primary);
            z-index: 10;
            clip-path: path('M25,10 C25,10 0,10 0,30 C0,50 25,80 25,80 C25,80 50,50 50,30 C50,10 25,10 25,10 Z');
            animation: float-up 1s forwards;
            opacity: 0.8;
        }
        
        @keyframes float-up {
            0% {
                transform: translate(-50%, -50%) scale(0.3);
                opacity: 0.8;
            }
            100% {
                transform: translate(-50%, -80%) scale(1.5);
                opacity: 0;
            }
        }
        
        .profile-action.active {
            background-color: rgba(244, 67, 54, 0.1);
            color: #F44336;
            border-color: #F44336;
        }
        
        .error-message {
            color: var(--color-error);
            font-size: 1.2rem;
            margin-top: 0.5rem;
        }
        
        .success-message {
            background: var(--color-success);
            color: white;
            padding: 1.5rem;
            border-radius: var(--border-radius-md);
            text-align: center;
            margin: 2rem 0;
            font-weight: 500;
        }
        
        input.invalid {
            border-color: var(--color-error) !important;
            background-color: rgba(244, 67, 54, 0.05);
        }
        
        .no-scroll {
            overflow: hidden;
        }
    `;
    document.head.appendChild(style);
});