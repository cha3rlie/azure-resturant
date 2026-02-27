    // Menu Data
        const menuData = {
            starters: [
                { name: "Burrata & Heirloom", desc: "Local burrata, heritage tomatoes, basil oil, aged balsamic", price: "$18", image: "https://images.unsplash.com/photo-1529312266912-b33cf6227e24?auto=format&fit=crop&w=400&q=80" },
                { name: "Grilled Octopus", desc: "Charred octopus, fingerling potatoes, salsa verde", price: "$24", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&q=80" },
                { name: "Mediterranean Mezze", desc: "Hummus, baba ganoush, olives, warm pita", price: "$16", image: "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=400&q=80" }
            ],
            mains: [
                { name: "Whole Branzino", desc: "Mediterranean sea bass, lemon, capers, olive oil", price: "$42", image: "https://images.unsplash.com/photo-1534939561126-855b8675edd7?auto=format&fit=crop&w=400&q=80" },
                { name: "Lamb Osso Buco", desc: "Braised lamb shank, saffron risotto, gremolata", price: "$48", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80" },
                { name: "Seafood Cioppino", desc: "Daily catch, shellfish, tomato-fennel broth, sourdough", price: "$38", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&q=80" }
            ],
            desserts: [
                { name: "Olive Oil Cake", desc: "Citrus olive oil cake, mascarpone, seasonal berries", price: "$12", image: "https://images.unsplash.com/photo-1519340333755-56e9c1d04579?auto=format&fit=crop&w=400&q=80" },
                { name: "Baklava Ice Cream", desc: "House-made baklava, honey ice cream, pistachio", price: "$14", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=400&q=80" },
                { name: "Lemon Posset", desc: "Creamy lemon custard, shortbread, lavender", price: "$11", image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=400&q=80" }
            ]
        };

        // Render Menu
        function renderMenu(category) {
            const grid = document.getElementById('menuGrid');
            grid.innerHTML = '';
            
            menuData[category].forEach((item, index) => {
                const card = document.createElement('div');
                card.className = 'dish-card bg-white rounded-2xl overflow-hidden shadow-sm';
                card.innerHTML = `
                    <div class="h-48 overflow-hidden">
                        <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover transition-transform duration-500 hover:scale-110">
                    </div>
                    <div class="p-6">
                        <div class="flex justify-between items-start mb-2">
                            <h3 class="font-display text-xl text-[#2C3E50]">${item.name}</h3>
                            <span class="dish-price font-display text-xl text-[#006D77] transition-colors">${item.price}</span>
                        </div>
                        <p class="text-gray-600 text-sm leading-relaxed">${item.desc}</p>
                    </div>
                `;
                grid.appendChild(card);
                
                // Stagger animation
                gsap.from(card, {
                    y: 30,
                    opacity: 0,
                    duration: 0.6,
                    delay: index * 0.1,
                    ease: "power2.out"
                });
            });
        }

        // Initialize
        document.addEventListener('DOMContentLoaded', () => {
            // Remove loader
            setTimeout(() => {
                document.getElementById('loader').classList.add('hidden');
            }, 800);

            // Render initial menu
            renderMenu('starters');

            // Tab switching
            document.querySelectorAll('.menu-tab').forEach(tab => {
                tab.addEventListener('click', () => {
                    // Update active state
                    document.querySelectorAll('.menu-tab').forEach(t => {
                        t.classList.remove('active', 'bg-[#006D77]', 'text-white');
                        t.classList.add('text-[#006D77]');
                    });
                    tab.classList.add('active', 'bg-[#006D77]', 'text-white');
                    tab.classList.remove('text-[#006D77]');
                    
                    // Render category
                    renderMenu(tab.dataset.category);
                });
            });

            // Custom cursor
            const cursor = document.getElementById('cursor');
            if (cursor && window.matchMedia('(pointer: fine)').matches) {
                document.addEventListener('mousemove', (e) => {
                    cursor.style.left = e.clientX + 'px';
                    cursor.style.top = e.clientY + 'px';
                });

                document.querySelectorAll('a, button').forEach(el => {
                    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
                    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
                });
            }

            // Navigation scroll effect
            const navbar = document.getElementById('navbar');
            window.addEventListener('scroll', () => {
                if (window.scrollY > 50) {
                    navbar.classList.add('nav-scrolled');
                } else {
                    navbar.classList.remove('nav-scrolled');
                }
            }, { passive: true });

            // Mobile menu toggle
            const menuToggle = document.getElementById('menuToggle');
            const mobileNav = document.getElementById('mobileNav');
            
            menuToggle.addEventListener('click', () => {
                menuToggle.classList.toggle('active');
                mobileNav.classList.toggle('active');
                document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
            });

            document.querySelectorAll('.mobile-link').forEach(link => {
                link.addEventListener('click', () => {
                    menuToggle.classList.remove('active');
                    mobileNav.classList.remove('active');
                    document.body.style.overflow = '';
                });
            });

            // Story image reveal
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.3 });

            const storyImage = document.getElementById('storyImage');
            if (storyImage) observer.observe(storyImage);

            // Form handling
            document.getElementById('bookingForm').addEventListener('submit', (e) => {
                e.preventDefault();
                const modal = document.getElementById('successModal');
                const content = document.getElementById('modalContent');
                
                modal.classList.remove('opacity-0', 'pointer-events-none');
                content.classList.remove('scale-95');
                content.classList.add('scale-100');
                
                e.target.reset();
            });

            // GSAP Animations
            if (typeof gsap !== 'undefined') {
                gsap.registerPlugin(ScrollTrigger);

                // Hero parallax
                gsap.to('.stacked-images img', {
                    scrollTrigger: {
                        trigger: '.stacked-images',
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: 1
                    },
                    y: (i) => (i + 1) * 30,
                    rotation: (i) => (i % 2 === 0 ? 5 : -5)
                });

                // Section reveals
                gsap.utils.toArray('section').forEach(section => {
                    gsap.from(section.querySelectorAll('h2, p, .dish-card'), {
                        scrollTrigger: {
                            trigger: section,
                            start: 'top 80%',
                            toggleActions: 'play none none reverse'
                        },
                        y: 30,
                        opacity: 0,
                        duration: 0.8,
                        stagger: 0.1,
                        ease: 'power2.out'
                    });
                });
            }
        });

        function closeModal() {
            const modal = document.getElementById('successModal');
            const content = document.getElementById('modalContent');
            
            modal.classList.add('opacity-0', 'pointer-events-none');
            content.classList.remove('scale-100');
            content.classList.add('scale-95');
        }

        function downloadMenu() {
            alert('Menu PDF download would start here');
        }

        // Close modal on escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeModal();
        });