        /* --- Configuración Inicial --- */
        document.getElementById('currentYear').textContent = new Date().getFullYear();

        /* --- Scroll Reveal Animation --- */
        window.addEventListener('scroll', () => {
            let reveals = document.querySelectorAll('.reveal');
            for (let i = 0; i < reveals.length; i++) {
                let windowHeight = window.innerHeight;
                let revealTop = reveals[i].getBoundingClientRect().top;
                let revealPoint = 150;
                if (revealTop < windowHeight - revealPoint) {
                    reveals[i].classList.add('active');
                }
            }
        });

              /* --- Testimonials Carousel (Vanilla JS) --- */
        const wrapper = document.getElementById('testimonialWrapper');
        const items = document.querySelectorAll('.testimonial-item');
        const dotsContainer = document.getElementById('carouselDots');
        let currentIndex = 0;

        // Crear puntos
        items.forEach((_, i) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        });

        function goToSlide(index) {
            currentIndex = index;
            wrapper.style.transform = `translateX(-${index * 100}%)`;
            const dots = document.querySelectorAll('.dot');
            dots.forEach(d => d.classList.remove('active'));
            dots[index].classList.add('active');
        }

        function nextSlide() {
            currentIndex = (currentIndex + 1) % items.length;
            goToSlide(currentIndex);
        }

        function prevSlide() {
            currentIndex = (currentIndex - 1 + items.length) % items.length;
            goToSlide(currentIndex);
        }

        // Auto play
        setInterval(() => {
            currentIndex = (currentIndex + 1) % items.length;
            goToSlide(currentIndex);
        }, 8000);

                           /* --- Modal de Estaciones con Google Maps --- */
        function openStation(title, description, lat, lng) {
            document.getElementById('stationTitle').textContent = title;
            document.getElementById('stationDescription').textContent = description;
            
            // Mapa embebido (centrado en la estación)
            const mapUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3692.510000000000!2d${lng}!3d${lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z!5e0!3m2!1ses!2smx!4v1`;
            document.getElementById('stationMap').src = mapUrl;
            
            // Enlace para abrir en Google Maps
            const linkUrl = `https://www.google.com/maps?q=${lat},${lng}`;
            document.getElementById('stationLink').href = linkUrl;
            
            var modal = new bootstrap.Modal(document.getElementById('stationModal'));
            modal.show();
        }


                /* --- Modal de Noticias --- */
        function openNews(title, badge, badgeColor, date, excerpt, fullText, imageUrl) {
            document.getElementById('newsTitle').textContent = title;
            document.getElementById('newsBadge').textContent = badge;
            document.getElementById('newsBadge').className = 'badge ' + badgeColor + ' mb-3';
            document.getElementById('newsDate').textContent = date;
            document.getElementById('newsExcerpt').textContent = excerpt;
            document.getElementById('newsFull').textContent = fullText;
            document.getElementById('newsImage').src = imageUrl;
            var modal = new bootstrap.Modal(document.getElementById('newsModal'));
            modal.show();
        }


        /* --- FAQ Accordion --- */
        function toggleFaq(btn) {
            const content = btn.nextElementSibling;
            const allBtns = document.querySelectorAll('.faq-btn');
            const allContent = document.querySelectorAll('.faq-content');

            allBtns.forEach(b => {
                if(b !== btn) b.classList.remove('active');
            });

            allContent.forEach(c => {
                if(c !== content) c.style.maxHeight = null;
            });

            btn.classList.toggle('active');
            if (content.style.maxHeight) {
                content.style.maxHeight = null;
            } else {
                content.style.maxHeight = content.scrollHeight + "px";
            }
        }

              /* --- Form Handling (Simulation) --- */
        function handleForm(event, formId) {
            event.preventDefault();
            
            // Si es el formulario de boletín, muestra el overlay de newsletter
            if (formId === 'newsletterForm') {
                const overlay = document.getElementById('newsletterOverlay');
                overlay.style.display = 'flex';
            } else {
                // Si es el formulario de quejas/contacto, muestra el overlay de reporte
                const overlay = document.getElementById('successOverlay');
                overlay.style.display = 'flex';
            }
            
            document.getElementById(formId).reset();
        }

        /* --- Animación Navbar al Scroll --- */
        window.onscroll = function() {
            const nav = document.querySelector('.navbar');
            if (window.pageYOffset > 50) {
                nav.style.padding = "5px 0";
                nav.style.backgroundColor = "rgba(32, 52, 120, 1)";
            } else {
                nav.style.padding = "15px 0";
                nav.style.backgroundColor = "rgba(32, 52, 120, 0.95)";
            }
        };