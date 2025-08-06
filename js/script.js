// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Set current year in footer
    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close mobile menu when clicking on a nav link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // Active navigation link based on scroll position
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').substring(1) === current) {
                item.classList.add('active');
            }
        });

        // Show/hide back to top button
        const backToTop = document.querySelector('.back-to-top');
        if (backToTop) {
            if (window.pageYOffset > 300) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        }
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70, // Adjust for header height
                    behavior: 'smooth'
                });
            }
        });
    });

    // Form submission handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Basic form validation
            if (!name || !email || !subject || !message) {
                alert('Please fill in all fields');
                return;
            }
            
            // Here you would typically send the form data to a server
            // For this example, we'll just show a success message
            alert(`Thank you for your message, ${name}! I'll get back to you soon.`);
            contactForm.reset();
        });
    }

    // Animation on scroll functionality
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in, .animated-underline');
    const staggerItems = document.querySelectorAll('.stagger-item');
    
    // Initial check for elements in viewport
    checkAnimations();
    checkStaggeredItems();
    animateSkillBars();
    
    // Check animations on scroll
    window.addEventListener('scroll', function() {
        checkAnimations();
        checkStaggeredItems();
        animateSkillBars();
    });
    
    function checkAnimations() {
        animatedElements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementPosition < windowHeight * 0.85) {
                element.classList.add('active');
            }
        });
    }
    
    function checkStaggeredItems() {
        const staggerSections = {};
        
        // Group stagger items by their parent section
        staggerItems.forEach(item => {
            const section = item.closest('section');
            if (section && section.id) {
                if (!staggerSections[section.id]) {
                    staggerSections[section.id] = [];
                }
                staggerSections[section.id].push(item);
            }
        });
        
        // Apply staggered animations for each section
        for (const sectionId in staggerSections) {
            const items = staggerSections[sectionId];
            const sectionElement = document.getElementById(sectionId);
            
            if (sectionElement) {
                const sectionPosition = sectionElement.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;
                
                if (sectionPosition < windowHeight * 0.85) {
                    items.forEach((item, index) => {
                        if (!item.classList.contains('active')) {
                            setTimeout(() => {
                                item.classList.add('active');
                            }, 150 * index);
                        }
                    });
                }
            }
        }
    }

    // Animate skill progress bars
    function animateSkillBars() {
        const skillSection = document.querySelector('.skills');
        const skillBars = document.querySelectorAll('.skill-progress');
        
        if (skillSection) {
            const sectionPosition = skillSection.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (sectionPosition < windowHeight * 0.85) {
                skillBars.forEach(bar => {
                    if (!bar.classList.contains('animated')) {
                        const progress = bar.getAttribute('data-progress');
                        bar.style.width = '0%';
                        setTimeout(() => {
                            bar.style.width = progress + '%';
                            bar.classList.add('animated');
                        }, 300);
                    }
                });
            }
        }
    }
    
    // Add typing animation to hero heading
    const heroHeading = document.querySelector('.hero .name');
    if (heroHeading) {
        heroHeading.classList.add('typing-animation');
    }
    
    // Add pulse animation to icons
    const icons = document.querySelectorAll('.about-details i, .contact-item i, .education-icon i, .experience-icon i');
    icons.forEach(icon => {
        icon.classList.add('pulse');
    });
    
    // Add glow effect to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.classList.add('glow-effect');
    });

    // Initialize animations for elements already in view
    setTimeout(() => {
        checkAnimations();
        checkStaggeredItems();
    }, 100);
});