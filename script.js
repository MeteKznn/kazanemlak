// Custom JavaScript for Kazan Emlak Website

document.addEventListener('DOMContentLoaded', function() {
    
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('bg-white', 'shadow');
        } else {
            navbar.classList.remove('bg-white', 'shadow');
        }
    });

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Active navigation link highlighting
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', function() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Property search form handling
    const searchForm = document.querySelector('#search form');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const searchData = {};
            
            // Collect form inputs
            this.querySelectorAll('select, input[type="text"]').forEach(input => {
                if (input.value && input.value !== input.options[0]?.text) {
                    searchData[input.name || input.placeholder] = input.value;
                }
            });
            
            // Collect checkboxes
            this.querySelectorAll('input[type="checkbox"]:checked').forEach(checkbox => {
                searchData[checkbox.id] = checkbox.checked;
            });
            
            // Simulate search (in real app, this would send to server)
            console.log('Search data:', searchData);
            alert('Arama yapılıyor... Bu özellik geliştirme aşamasındadır.');
        });
    }

    // Contact form handling
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const contactData = {};
            
            this.querySelectorAll('input, textarea').forEach(input => {
                if (input.value) {
                    contactData[input.placeholder] = input.value;
                }
            });
            
            // Simulate form submission (in real app, this would send to server)
            console.log('Contact data:', contactData);
            alert('Mesajınız gönderildi! En kısa sürede size dönüş yapacağız.');
            
            // Reset form
            this.reset();
        });
    }

    // Newsletter subscription
    const newsletterForm = document.querySelector('footer form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]').value;
            if (email) {
                alert('Bültenimize başarıyla abone oldunuz!');
                this.reset();
            }
        });
    }

    // Property card hover effects
    const propertyCards = document.querySelectorAll('.property-card');
    propertyCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Agent card hover effects
    const agentCards = document.querySelectorAll('.agent-card');
    agentCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Location card click handling
    const locationCards = document.querySelectorAll('.location-card');
    locationCards.forEach(card => {
        card.addEventListener('click', function() {
            const location = this.querySelector('h5').textContent;
            alert(`${location} lokasyonundaki emlakları görüntülüyorsunuz. Bu özellik geliştirme aşamasındadır.`);
        });
    });

    // Property detail button handling
    const propertyButtons = document.querySelectorAll('.property-card .btn-primary');
    propertyButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const propertyTitle = this.closest('.property-card').querySelector('.card-title').textContent;
            alert(`${propertyTitle} detayları görüntüleniyor. Bu özellik geliştirme aşamasındadır.`);
        });
    });

    // Agent contact button handling
    const agentContactButtons = document.querySelectorAll('.agent-contact .btn');
    agentContactButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const agentName = this.closest('.agent-card').querySelector('h5').textContent;
            const contactType = this.querySelector('i').classList.contains('fa-phone') ? 'telefon' : 'e-posta';
            alert(`${agentName} ile ${contactType} üzerinden iletişime geçiliyor. Bu özellik geliştirme aşamasındadır.`);
        });
    });

    // Scroll to top functionality
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopBtn.className = 'btn btn-primary position-fixed';
    scrollToTopBtn.style.cssText = 'bottom: 20px; right: 20px; width: 50px; height: 50px; border-radius: 50%; z-index: 1000; display: none;';
    document.body.appendChild(scrollToTopBtn);

    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollToTopBtn.style.display = 'block';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    });

    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Loading animation for sections
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    // Observe all sections for animation
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });

    // Mobile menu toggle enhancement
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggler && navbarCollapse) {
        navbarToggler.addEventListener('click', function() {
            navbarCollapse.classList.toggle('show');
        });

        // Close mobile menu when clicking on a link
        const mobileNavLinks = navbarCollapse.querySelectorAll('.nav-link');
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', function() {
                navbarCollapse.classList.remove('show');
            });
        });
    }

    // Form validation enhancement
    const formInputs = document.querySelectorAll('input, textarea, select');
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.hasAttribute('required') && !this.value.trim()) {
                this.classList.add('is-invalid');
            } else {
                this.classList.remove('is-invalid');
            }
        });

        input.addEventListener('input', function() {
            if (this.classList.contains('is-invalid')) {
                this.classList.remove('is-invalid');
            }
        });
    });

    // Price range slider (if needed in future)
    function createPriceSlider() {
        const priceRange = document.querySelector('select:contains("Fiyat Aralığı")');
        if (priceRange) {
            // This could be enhanced with a proper range slider library
            console.log('Price range slider ready for enhancement');
        }
    }

    // Initialize price slider
    createPriceSlider();

    // Console welcome message
    console.log('🎉 Kazan Emlak websitesi başarıyla yüklendi!');
    console.log('📧 Geliştirici ile iletişim: info@kazanemlak.com');
    console.log('🔧 Bu website HTML, CSS ve JavaScript ile geliştirilmiştir.');

});

// Utility function to check if element contains text
Element.prototype.contains = function(text) {
    return this.textContent.includes(text);
};

// Add some CSS for the scroll to top button
const additionalStyles = `
    .btn-primary.position-fixed {
        transition: all 0.3s ease;
        box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
    }
    
    .btn-primary.position-fixed:hover {
        transform: translateY(-3px);
        box-shadow: 0 6px 20px rgba(37, 99, 235, 0.4);
    }
    
    .is-invalid {
        border-color: #dc3545 !important;
        box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25) !important;
    }
    
    .fade-in-up {
        animation: fadeInUp 0.6s ease-out;
    }
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet); 