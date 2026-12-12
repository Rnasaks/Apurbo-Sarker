function randomRange(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  const starCount = 50;
  const starsContainer = document.querySelector('.stars');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  for (let i = 0; starsContainer && !reducedMotion && i < starCount; i++) {
    const star = document.createElement('div');
    star.classList.add('star');

    const starTailLength = randomRange(500, 750) / 100 + 'em';
    const topOffset = randomRange(0, 10000) / 100 + 'vh';
    const fallDuration = randomRange(6000, 12000) / 1000 + 's';
    const fallDelay = randomRange(0, 10000) / 1000 + 's';

    star.style.setProperty('--star-tail-length', starTailLength);
    star.style.setProperty('--top-offset', topOffset);
    star.style.setProperty('--fall-duration', fallDuration);
    star.style.setProperty('--fall-delay', fallDelay);

    starsContainer.appendChild(star);
  }

document.addEventListener('DOMContentLoaded', function () {
    // Toggle Menu Functionality
    const menuBtn = document.querySelector('.menu-btn');
    const navbarLinksWrapper = document.querySelector('.navbar-links');

    function closeMenu() {
        menuBtn?.classList.remove('active');
        navbarLinksWrapper?.classList.remove('active');
        menuBtn?.setAttribute('aria-expanded', 'false');
        menuBtn?.setAttribute('aria-label', 'Open menu');
    }

    menuBtn?.addEventListener('click', function () {
        const isOpen = menuBtn.classList.toggle('active');
        navbarLinksWrapper?.classList.toggle('active', isOpen);
        menuBtn.setAttribute('aria-expanded', String(isOpen));
        menuBtn.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeMenu();
            document.querySelectorAll('.dropdown-menu').forEach(menu => {
                menu.style.display = 'none';
            });
            document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
                toggle.setAttribute('aria-expanded', 'false');
            });
        }
    });

    // Close Menu When Link is Clicked
    const navbarLinks = document.querySelectorAll('.navbar-links li a');
    navbarLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Show/Hide Menu When Scrolling
    const homeSection = document.querySelector('#home');
    window.addEventListener('scroll', function () {
        homeSection?.classList.toggle('active', window.scrollY > 140);
    });

    // dropdown Section
    document.querySelectorAll('.dropdown').forEach(dropdown => {
        const toggle = dropdown.querySelector('.dropdown-toggle');
        const menu = dropdown.querySelector('.dropdown-menu');
        if (!toggle || !menu) return;

        toggle.addEventListener('click', function () {
            const isOpen = menu.style.display === 'block';
            menu.style.display = isOpen ? 'none' : 'block';
            toggle.setAttribute('aria-expanded', String(!isOpen));
        });

        dropdown.addEventListener('mouseenter', function () {
            if (window.matchMedia('(hover: hover)').matches) {
                menu.style.display = 'block';
                toggle.setAttribute('aria-expanded', 'true');
            }
        });

        dropdown.addEventListener('mouseleave', function () {
            menu.style.display = 'none';
            toggle.setAttribute('aria-expanded', 'false');
        });

        document.addEventListener('click', function (event) {
            if (!dropdown.contains(event.target)) {
                menu.style.display = 'none';
                toggle.setAttribute('aria-expanded', 'false');
            }
        });
    });

    // Home Banner Section
    const roleElement = document.querySelector('.line3 .flicker');
    const roles = ['Digital Marketer', 'Web Developer', 'SEO Specialist', 'Lead Generation Expert'];
    if (roleElement && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        let roleIndex = 0;
        let characterIndex = roles[roleIndex].length;
        let deleting = true;

        function typeRole() {
            const role = roles[roleIndex];
            if (deleting) {
                characterIndex--;
                if (characterIndex === 0) {
                    roleIndex = (roleIndex + 1) % roles.length;
                    deleting = false;
                }
            } else {
                characterIndex++;
                if (characterIndex === role.length) {
                    deleting = true;
                    roleElement.textContent = role;
                    window.setTimeout(typeRole, 1000);
                    return;
                }
            }
            roleElement.textContent = role.slice(0, characterIndex);
            window.setTimeout(typeRole, deleting ? 55 : 90);
        }

        window.setTimeout(typeRole, 1000);
    }

    // About Section
    // Function to handle animation of facts
    function animateFacts() {
        const factBoxes = document.querySelectorAll('.fact-box');
        factBoxes.forEach(function (box) {
            const factValueElement = box.querySelector('h2');
            if (!factValueElement) return;
            const factValue = Number(factValueElement.textContent.replace(/\D/g, ''));
            const progressBar = box.querySelector('.progress-bar');
            const progressValue = box.querySelector('.progress-value');
            if (!progressBar || !progressValue || !Number.isFinite(factValue) || factValue <= 0) return;

            let currentValue = 0;
            const increment = factValue / 2000; // Adjust for 60fps

            function update() {
                currentValue += increment;
                if (currentValue > factValue) {
                    currentValue = factValue;
                }

                progressValue.textContent = Math.ceil(currentValue);
                progressBar.style.width = `${(currentValue / factValue) * 100}%`;

                if (currentValue < factValue) {
                    setTimeout(update, 16); // Update every ~16ms (60fps)
                }
            }

            update(); // Start the animation loop
        });
    }

    animateFacts();

    // Skills Section
    document.querySelectorAll('.skill').forEach(function (skill, index) {
        const target = [95, 87, 76, 63, 47][index];
        if (target !== undefined) animateSkill(skill, target);
    });

    function animateSkill(skillElement, targetValue) {
        const circle = skillElement.querySelector('.outer-circle circle');
        const counterElement = skillElement.querySelector('.counter span');
        if (!circle || !counterElement) return;

        if (reducedMotion) {
            counterElement.textContent = String(targetValue);
            circle.style.strokeDashoffset = `${464 - targetValue * 4.65}px`;
            return;
        }

        const start = performance.now();
        const duration = 2000;
        function update(now) {
            const progress = Math.min((now - start) / duration, 1);
            const easedProgress = 1 - Math.pow(1 - progress, 3);
            const value = Math.ceil(targetValue * easedProgress);
            counterElement.textContent = String(value);
            circle.style.strokeDashoffset = `${464 - targetValue * 4.65 * easedProgress}px`;
            if (progress < 1) window.requestAnimationFrame(update);
        }
        window.requestAnimationFrame(update);
    }

    // Founder Section
    const founderPhoto = document.querySelector('.founder-photo');
    const founderDescription = document.getElementById('founderDescription');

    founderPhoto?.addEventListener('click', function () {
        founderDescription?.classList.toggle('active');
    });

    

    // Order Project Section
    const bKashPaymentButton = document.getElementById('bKashPaymentButton');
    bKashPaymentButton?.addEventListener('click', async function (e) {
        e.preventDefault();
        try {
            const merchantId = '01324220899';
            const amount = 100;
            const paymentRequestID = generatePaymentRequestID();
            const paymentURL = `https://www.bkash.com/bKash-payment?merchantid=${merchantId}&paymentRequestId=${paymentRequestID}&amount=${amount}`;
            await openPaymentURL(paymentURL);
        } catch (error) {
            console.error('An error occurred while processing payment:', error);
        }
    });

    function generatePaymentRequestID() {
        return 'REQ' + Math.floor(Math.random() * 1000000);
    }

    async function openPaymentURL(url) {
        return new Promise((resolve, reject) => {
            const newWindow = window.open(url, '_blank');
            if (newWindow) {
                resolve();
            } else {
                reject(new Error('Popup blocked by the browser. Please allow popups and try again.'));
            }
        });
    }

    // Blogs Section
    const blogPosts = document.querySelectorAll('.blog-post');
    blogPosts.forEach(post => {
        const viewPostLink = post.querySelector('a');
        viewPostLink?.addEventListener('click', function (e) {
            e.preventDefault();
            const postUrl = viewPostLink.getAttribute('href');
            window.open(postUrl, '_blank', 'noopener,noreferrer');
        });
    });

    // Contact Section


    // Footer Section
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    const newsletterForm = document.querySelector('.footer-newsletter form');
    newsletterForm?.addEventListener('submit', function (e) {
        e.preventDefault();
        alert('Newsletter sign-up is not available yet. Please contact me by email instead.');
    });
});
