const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm) {
    contactForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value,
        };

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();
            if (response.ok && data.success) {
                formStatus.textContent = data.message;
                formStatus.style.color = '#1d6522';
                contactForm.reset();
            } else {
                formStatus.textContent = data.error || 'Unable to send message.';
                formStatus.style.color = '#a12f2f';
            }
        } catch (error) {
            formStatus.textContent = 'Unable to send message. Please try again later.';
            formStatus.style.color = '#a12f2f';
        }
    });
}
