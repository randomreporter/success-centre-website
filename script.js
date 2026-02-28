document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const icon = menuToggle.querySelector('i');

    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');

        // Toggle icon between bars and xmark
        if (mobileMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when a link is clicked
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        });
    });

    // 2. Navbar Background on Scroll
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Highlight Active Nav Link on Scroll
    const sections = document.querySelectorAll('section, header');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            // Adjust the offset for the fixed navbar
            if (scrollY >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // 4. Contact Form Submission (Mailto fallback for static sites)
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const course = document.getElementById('class').value;

            // Note: Replace this with the actual email address of the tuition center
            const centerEmail = "successcentre@example.com";

            // Construct email subject and body
            const subject = encodeURIComponent(`New Admission Inquiry from ${name}`);
            const body = encodeURIComponent(`Hello Success Centre Team,\n\nI am interested in your classes. Here are my details:\n\nName: ${name}\nPhone Number: ${phone}\nCourse Interested In: ${course}\n\nPlease call me back to discuss enrollment.\n\nThank you.`);

            // Open default email client
            const mailtoLink = `mailto:${centerEmail}?subject=${subject}&body=${body}`;
            window.location.href = mailtoLink;

            // Optional: Show a brief success message or reset the form
            alert("Your email client has been opened. Please send the email to complete your inquiry.");
            contactForm.reset();
        });
    }
});
