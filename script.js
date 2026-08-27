document.addEventListener('DOMContentLoaded', () => {
    // Add simple fade-in animations on scroll
    const sections = document.querySelectorAll('.section');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        sectionObserver.observe(section);
    });

    // Form submission handling via Web3Forms API
    const form = document.querySelector('.contact-form');
    if(form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = form.querySelector('button');
            const originalText = btn.textContent;
            btn.textContent = 'Sending...';
            
            try {
                const response = await fetch(form.action, {
                    method: form.method,
                    body: new FormData(form),
                    headers: {
                        'Accept': 'application/json'
                    }
                });
                
                if (response.ok) {
                    btn.textContent = 'Message Sent!';
                    btn.style.backgroundColor = 'var(--success)';
                    btn.style.borderColor = 'var(--success)';
                    btn.style.boxShadow = '0 0 15px rgba(16, 185, 129, 0.4)';
                    form.reset();
                } else {
                    btn.textContent = 'Error Sending';
                    btn.style.backgroundColor = 'var(--error)';
                    btn.style.borderColor = 'var(--error)';
                }
            } catch (error) {
                btn.textContent = 'Network Error';
                btn.style.backgroundColor = 'var(--error)';
                btn.style.borderColor = 'var(--error)';
            }
            
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.backgroundColor = '';
                btn.style.borderColor = '';
                btn.style.boxShadow = '';
            }, 3000);
        });
    }
});
