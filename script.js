const products = [
    { name: "Stridex Premium",oldPrice: 2999, price: 129.99, imgs: ["photo-1542291026-7eec264c27ff.jpg", "photo-1483985988355-763728e1935b.jpg", "photo-1502005229762-cf1b2da7c5d6.jpg","photo-1522312346375-d1a52e2b99b3.jpg", "photo-1596462502278-27bfdc403348.jpg","photo-1523275335684-37898b6baf30.jpg","photo-1522312346375-d1a52e2b99b3.jpg", "photo-1596462502278-27bfdc403348.jpg","photo-1523275335684-37898b6baf30.jpg","photo-1522312346375-d1a52e2b99b3.jpg", "photo-1596462502278-27bfdc403348.jpg","photo-1523275335684-37898b6baf30.jpg"], sizes: [6, 7, 8, 9, 10] },
    { name: "Sports Edition",oldPrice: 2999, price: 180.00, imgs: ["photo-1522312346375-d1a52e2b99b3.jpg", "photo-1596462502278-27bfdc403348.jpg","photo-1523275335684-37898b6baf30.jpg","photo-1522312346375-d1a52e2b99b3.jpg", "photo-1596462502278-27bfdc403348.jpg","photo-1523275335684-37898b6baf30.jpg"], sizes: [7, 8, 10] },
    { name: "Stridex Premium",oldPrice: 2999, price: 129.99, imgs: ["photo-1542291026-7eec264c27ff.jpg", "photo-1483985988355-763728e1935b.jpg", "photo-1502005229762-cf1b2da7c5d6.jpg"], sizes: [6, 7, 8, 9, 10] },
    { name: "Sports Edition",oldPrice: 2999, price: 180.00, imgs: ["photo-1522312346375-d1a52e2b99b3.jpg", "photo-1596462502278-27bfdc403348.jpg","photo-1523275335684-37898b6baf30.jpg"], sizes: [7, 8, 10] },
    { name: "Stridex Premium",oldPrice: 2999, price: 129.99, imgs: ["photo-1542291026-7eec264c27ff.jpg", "photo-1483985988355-763728e1935b.jpg", "photo-1502005229762-cf1b2da7c5d6.jpg","photo-1522312346375-d1a52e2b99b3.jpg", "photo-1596462502278-27bfdc403348.jpg","photo-1523275335684-37898b6baf30.jpg","photo-1522312346375-d1a52e2b99b3.jpg", "photo-1596462502278-27bfdc403348.jpg","photo-1523275335684-37898b6baf30.jpg","photo-1522312346375-d1a52e2b99b3.jpg", "photo-1596462502278-27bfdc403348.jpg","photo-1523275335684-37898b6baf30.jpg"], sizes: [6, 7, 8, 9, 10] },
    { name: "Sports Edition",oldPrice: 2999, price: 180.00, imgs: ["photo-1522312346375-d1a52e2b99b3.jpg", "photo-1596462502278-27bfdc403348.jpg","photo-1523275335684-37898b6baf30.jpg","photo-1522312346375-d1a52e2b99b3.jpg", "photo-1596462502278-27bfdc403348.jpg","photo-1523275335684-37898b6baf30.jpg"], sizes: [7, 8, 10] },
    { name: "Stridex Premium",oldPrice: 2999, price: 129.99, imgs: ["photo-1542291026-7eec264c27ff.jpg", "photo-1483985988355-763728e1935b.jpg", "photo-1502005229762-cf1b2da7c5d6.jpg"], sizes: [6, 7, 8, 9, 10] },
    { name: "Sports Edition",oldPrice: 2999, price: 180.00, imgs: ["photo-1522312346375-d1a52e2b99b3.jpg", "photo-1596462502278-27bfdc403348.jpg","photo-1523275335684-37898b6baf30.jpg"], sizes: [7, 8, 10] }
];


const container = document.getElementById('productContainer');
const whatsappNumber = "8801311657122";

products.forEach((p, index) => {
    const discount = Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);
    container.innerHTML += `
        <div class="product-card">
            <div onclick="openLightbox(${index})">
                <img src="${p.imgs[0]}" alt="${p.name}">
            </div>
            <div class="card-content">
                <h3>${p.name}</h3>
                <div class="price-box">
                    <span class="new-price">৳${p.price}</span>
                    <span class="old-price">৳${p.oldPrice}</span>
                    <span class="discount-tag">${discount}%</span>
                </div>
                <a href="https://wa.me/${whatsappNumber}?text=আমি ${p.name} কিনতে চাই" target="_blank" class="card-order-btn">Order Now</a>
            </div>
        </div>
    `;
});

function openLightbox(index) {
    const p = products[index];
    const discount = Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);
    
    document.getElementById("lightboxImg").src = p.imgs[0];
    document.getElementById("lightboxTitle").innerText = p.name;
    document.getElementById("lightboxPrice").innerHTML = `
        <span class="new-price">৳${p.price}</span> 
        <span class="old-price">৳${p.oldPrice}</span> 
        <span class="discount-tag">${discount}% OFF</span>
    `;
    document.getElementById("orderNowBtn").href = `https://wa.me/${whatsappNumber}?text=আমি ${p.name} কিনতে আগ্রহী। দাম: ৳${p.price}`;
    
    document.getElementById("thumbnailContainer").innerHTML = p.imgs.map(img => 
        `<img src="${img}" onclick="document.getElementById('lightboxImg').src='${img}'">`
    ).join('');
    
    document.getElementById("myLightbox").style.display = "block";
    window.history.pushState({lightbox: 'open'}, '');
}

function closeLightbox() {
    document.getElementById("myLightbox").style.display = "none";
    if (window.history.state) window.history.back();
}

window.onpopstate = () => closeLightbox();