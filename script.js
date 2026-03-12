document.addEventListener('DOMContentLoaded', () => {
    
    // Navbar scroll effect for premium feel
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 10px 30px rgba(58, 34, 24, 0.15)';
            navbar.style.padding = '10px 32px';
            navbar.style.backgroundColor = 'var(--accent-orange-hover)';
        } else {
            navbar.style.boxShadow = 'var(--shadow-soft)';
            navbar.style.padding = '12px 32px';
            navbar.style.backgroundColor = 'var(--accent-orange)';
        }
    });

    // Smooth Scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                // Offset calculation accounting for sticky header
                const headerOffset = 100;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});