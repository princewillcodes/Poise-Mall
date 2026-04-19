// 1. Configuration
const WHATSAPP_NUMBER = "233536969751"; 

// 2. Menu Toggle Logic
function toggleMenu() {
    const menu = document.getElementById('mobile-menu');
    if (!menu) return;

    menu.classList.toggle('hidden');
    
    // Prevent background scrolling
    if (!menu.classList.contains('hidden')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}

// 3. Product Logic
const products = [   
    { id: 1, name: "Coach Teri Shoulder Bag", price: 240, cat: "bags", desc: "Brown Coach bag with gold chain", img: "images/bag1.png" },
    { id: 2, name: "Coach Teri Shoulder Bag", price: 240, cat: "bags", desc: "Pink Coach bag with gold chain", img: "images/bag2.png" },
    { id: 3, name: "Saint Laurent Le 5 à 7 hobo bag", price: 150, cat: "bags", desc: "Saint Laurent hobo bag with gold clasp", img: "images/bag3.png" },
    { id: 4, name: "Saint Laurent Le 5 à 7 hobo bag", price: 150, cat: "bags", desc: "Saint Laurent hobo bag with gold clasp", img: "images/bag4.png" },
    { id: 5, name: "Coach Tabby Shoulder Bag 26", price: 220, cat: "bags", desc: "White pebbled leather bag with gold hardware", img: "images/bag5.png" },
    { id: 6, name: "Coach Tabby Shoulder Bag 26", price: 220, cat: "bags", desc: "Brown pebbled leather bag with gold hardware", img: "images/bag6.png" },
    { id: 7, name: "Tote Bags", price: 180, cat: "bags", desc: "Spacious and stylish leather tote bags", img: "images/bag7.png" },
    { id: 8, name: "Tote Bags", price: 140, cat: "bags", desc: "Spacious and stylish leather tote bags", img: "images/bag8.png" },
    { id: 9, name: "Jewellry Box", price: 169, cat: "box", desc: "Three-layer Mirror Style Portable Jewelry Box, Premium Lockable PU Leather - Black", img: "images/jewelbox.png" },
    { id: 10, name: "Jewellry Box", price: 110, cat: "box", desc: "Compact and elegant, this box keeps your jewellery organised", img: "images/jewelbox1.png" },
    { id: 11, name: "Lipstick Set", price: 100, cat: "lipstick", desc: "A curated collection of lipsticks in versatile shades", img: "images/lipstick.png" },
];

function displayProducts() {
    const categories = ['bags', 'box','lipstick',];
    categories.forEach(category => {
        const container = document.getElementById(`${category}-grid`);
        if (!container) return;
        const filtered = products.filter(p => p.cat === category);
        container.innerHTML = filtered.map(p => `
        <div class="product-card group">
            <div class="relative aspect-square overflow-hidden rounded-3xl bg-zinc-50">
            <img src="${p.img}" class="image-zoom w-full h-full object-cover" loading="lazy" onerror="this.src='https://placehold.co/400x400?text=Poise+Mall'">
            <div class="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center backdrop-blur-[2px]">
                <button onclick="sendOrder('${p.name}', '${p.price}', '${p.cat}')" class="bg-white text-slate-900 px-8 py-3 rounded-full font-bold shadow-2xl hover:bg-pink-500 hover:text-white transition-all">Order Now</button>
            </div>
        </div>
        <div class="mt-6 flex justify-between items-start px-2">
            <div class="max-w-[70%]">
                <h3 class="text-lg font-bold truncate">${p.name}</h3>
                <p class="text-slate-400 text-[10px] uppercase tracking-wider line-clamp-1">${p.desc}</p>
            </div>
            <p class="text-xl font-bold text-pink-600 whitespace-nowrap">GHS ${p.price}</p>
        </div>
    </div>
        `).join('');

        
    });
}

function sendOrder(name, price, cat) {
    const message = `Hello Poise Mall! 🌸%0A%0AI would like to order:%0A📦 *Product:* ${name}%0A🏷️ *Category:* ${cat}%0A💰 *Price:* GHS ${price}%0A%0AIs this item currently available?`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
}

document.addEventListener('DOMContentLoaded', displayProducts);