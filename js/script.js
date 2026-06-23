// script.js

document.addEventListener('DOMContentLoaded', () => {

    // 1. Loading Screen
    window.addEventListener('load', () => {
        const loader = document.getElementById('loader');
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    });

    // 2. Dark Mode Toggle Logic
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeToggleBtnMobile = document.getElementById('theme-toggle-mobile');
    const themeIcon = document.getElementById('theme-icon');
    const themeIconMobile = document.getElementById('theme-icon-mobile');
    const html = document.documentElement;

    if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        html.classList.add('dark');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
        themeIconMobile.classList.replace('fa-moon', 'fa-sun');
    } else {
        html.classList.remove('dark');
    }

    const toggleTheme = () => {
        html.classList.toggle('dark');
        if (html.classList.contains('dark')) {
            localStorage.setItem('theme', 'dark');
            themeIcon.classList.replace('fa-moon', 'fa-sun');
            themeIconMobile.classList.replace('fa-moon', 'fa-sun');
        } else {
            localStorage.setItem('theme', 'light');
            themeIcon.classList.replace('fa-sun', 'fa-moon');
            themeIconMobile.classList.replace('fa-sun', 'fa-moon');
        }
    };

    themeToggleBtn.addEventListener('click', toggleTheme);
    themeToggleBtnMobile.addEventListener('click', toggleTheme);

    // 3. Sticky Navbar
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('bg-white', 'dark:bg-darker', 'shadow-md');
            navbar.classList.remove('bg-transparent', 'py-4');
            navbar.classList.add('py-2');
        } else {
            navbar.classList.remove('bg-white', 'dark:bg-darker', 'shadow-md');
            navbar.classList.add('bg-transparent', 'py-4');
            navbar.classList.remove('py-2');
        }
    });

    // 4. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileIcon = mobileMenuBtn.querySelector('i');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        if(mobileMenu.classList.contains('hidden')){
            mobileIcon.classList.replace('fa-xmark', 'fa-bars');
        } else {
            mobileIcon.classList.replace('fa-bars', 'fa-xmark');
        }
    });

    // Menutup menu mobile ketika salah satu link diklik
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            mobileIcon.classList.replace('fa-xmark', 'fa-bars');
        });
    });

    // 5. Scroll Animation (Intersection Observer)
    const fadeElements = document.querySelectorAll('.fade-in');
    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    fadeElements.forEach(el => {
        appearOnScroll.observe(el);
    });

    // 6. Back to Top Button
    const backToTopBtn = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.remove('opacity-0', 'invisible');
            backToTopBtn.classList.add('opacity-100', 'visible');
        } else {
            backToTopBtn.classList.add('opacity-0', 'invisible');
            backToTopBtn.classList.remove('opacity-100', 'visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 7. Menu Filter & Search Logic (Mendukung banyak kategori)
    const filterBtns = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');
    const searchInput = document.getElementById('searchMenu');
    const noResults = document.getElementById('no-results');

    function filterMenu() {
        const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
        const searchTerm = searchInput.value.toLowerCase();
        let visibleCount = 0;

        menuItems.forEach(item => {
            const category = item.getAttribute('data-category');
            const title = item.querySelector('.menu-title').innerText.toLowerCase();
            
            // Logika split(' ') memungkinkan 1 kartu punya kategori "gadogado spesial"
            const matchesFilter = activeFilter === 'all' || category.split(' ').includes(activeFilter);
            const matchesSearch = title.includes(searchTerm);

            if (matchesFilter && matchesSearch) {
                item.style.display = 'block';
                setTimeout(() => item.style.opacity = '1', 10);
                visibleCount++;
            } else {
                item.style.opacity = '0';
                setTimeout(() => item.style.display = 'none', 300);
            }
        });

        if(visibleCount === 0) {
            setTimeout(() => noResults.classList.remove('hidden'), 300);
        } else {
            noResults.classList.add('hidden');
        }
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('active', 'bg-primary', 'text-white');
                b.classList.add('text-primary');
            });
            btn.classList.add('active', 'bg-primary', 'text-white');
            btn.classList.remove('text-primary');
            
            filterMenu();
        });
    });

    searchInput.addEventListener('input', filterMenu);

    // 8. Integrasi WhatsApp Dinamis (Menangkap Nama & Harga Menu)
    const btnPesanWA = document.querySelectorAll('.btn-pesan-wa');
    
    // GANTI DENGAN NOMOR WA ADMIN ANDA
    const nomorWhatsApp = "6285183103489"; 

    btnPesanWA.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault(); 
            
            // Ambil elemen kartu menu terdekat
            const menuCard = this.closest('.menu-item');
            
            // Ambil teks Nama Menu
            const namaMenu = menuCard.querySelector('.menu-title').innerText;
            
            // Ambil teks Harga Menu (Mencari elemen dengan class text-primary font-bold text-xl)
            const hargaMenu = menuCard.querySelector('.text-primary.font-bold.text-xl').innerText;
            
            // Template Pesan WA
            const pesan = `Halo Gado Prapatan Senen,%0A%0ASaya ingin memesan:%0A*- ${namaMenu} (${hargaMenu})*%0A%0AApakah menu ini tersedia? Mohon info total harga beserta ongkos kirimnya ya.%0ATerima kasih.`;
            
            // Generate link WA
            const waURL = `https://wa.me/${nomorWhatsApp}?text=${pesan}`;
            
            // Buka WA di tab baru
            window.open(waURL, '_blank');
        });
    });

});