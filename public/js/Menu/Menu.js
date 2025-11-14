let Menu = async () => {
    
    // 1. تزریق آیتم‌های منو
    const desktopNav = document.getElementById('desktop-nav');
    const mobileNav = document.getElementById('mobile-nav');
    
    if (!desktopNav || !mobileNav) {
        console.error("Desktop or Mobile navigation elements not found.");
        return;
    }

    try {
        let data = await fetch('http://localhost:3002/menu');
        let res = await data.json();
        
        let menuItemsHTML = res.map((elem) => {
            // توجه: لینک Home, About و ... در HTML شما قبلاً ثابت بود، 
            // اما اینجا از داده‌های db.json استفاده می‌کنیم.
            return `<a href="${elem.href}" class="nav-link">${elem.name}</a>`;
        }).join('');
        
        // تزریق آیتم‌ها
        desktopNav.insertAdjacentHTML("afterbegin", menuItemsHTML);
        mobileNav.insertAdjacentHTML("afterbegin", menuItemsHTML);

    } catch (error) {
        console.error("Failed to fetch menu items:", error);
    }
    
    // 2. منطق فعال‌سازی منوی همبرگری (JS-Controlled)
    const hamburger = document.getElementById('hamburger');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            // با کلیک، کلاس 'active' را به هر دو عنصر (همبرگر و منوی موبایل) اضافه/حذف می‌کند
            mobileNav.classList.toggle('active');
            hamburger.classList.toggle('active'); 
        });
        
        // بستن منو با کلیک روی هر لینک
        mobileNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }
}

export default Menu