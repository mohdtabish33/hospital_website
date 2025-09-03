document.addEventListener("DOMContentLoaded", function () {

    const menuIcon = document.querySelector('.fa-bars');
    const navbar = document.querySelector('.navbar');
    const header = document.querySelector('header');

    menuIcon.addEventListener('click', function () {
        this.classList.toggle('fa-times');
        navbar.classList.toggle('nav-toggle');
    });

    function handleScrollLoad() {
        menuIcon.classList.remove('fa-times');
        navbar.classList.remove('nav-toggle');

        if (window.scrollY > 30) {
            header.classList.add('header-active');
        } else {
            header.classList.remove('header-active');
        }
    }

    window.addEventListener('scroll', handleScrollLoad);
    window.addEventListener('load', handleScrollLoad);

});

/*Appointment */
document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.appointment-form');

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const name = this.querySelector('input[name="name"]');
            const email = this.querySelector('input[name="email"]');
            const phone = this.querySelector('input[name="phone"]');
            const department = this.querySelector('select[name="department"]');
            const message = this.querySelector('textarea[name="message"]');

            if (
                !name.value.trim() ||
                !email.value.trim() ||
                !phone.value.trim() ||
                !department.value ||
                !message.value.trim()
            ) {
                alert('❗ Please fill out all fields before submitting the form.');
                return;
            }

            const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
            if (!emailPattern.test(email.value.trim())) {
                alert('❗ Please enter a valid email address.');
                return;
            }
            const phonePattern = /^\d{10,}$/;
            if (!phonePattern.test(phone.value.trim())) {
                alert('❗ Please enter a valid phone number (at least 10 digits).');
                return;
            }

            alert('✅ Appointment booked successfully!');
            form.reset();
        });
    }
});

/*Contact */
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.querySelector('.contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const name = this.querySelector('input[name="name"]');
            const email = this.querySelector('input[name="email"]');
            const message = this.querySelector('textarea[name="message"]');


            if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
                alert('❗ Please fill out all fields.');
                return;
            }
              const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
            if (!emailPattern.test(email.value.trim())) {
                alert('❗ Please enter a valid email address.');
                return;
            }

            alert('✅ Message sent successfully!');
            contactForm.reset();
        });
    }
});
