// --- 1. نظام السلة ---
let cart = JSON.parse(localStorage.getItem('sadafaCart')) || [];

function updateCartUI() {
    document.querySelectorAll('#cartCount').forEach(el => el.textContent = cart.length);
    
    const listEl = document.getElementById('cartItemsList');
    const totalEl = document.getElementById('cartTotal');
    
    if(listEl) {
        listEl.innerHTML = '';
        let total = 0;

        if (cart.length === 0) {
            listEl.innerHTML = '<p style="text-align:center; color:#777;">السلة فاضية</p>';
        } else {
            cart.forEach((item, index) => {
                total += item.price;
                listEl.innerHTML += `
                    <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid #eee;">
                        <div style="flex: 1;">
                            <span style="font-size:14px;">${item.name}</span><br>
                            <span style="font-size:12px; color:#e91e63;">$${item.price.toFixed(2)}</span>
                        </div>
                        <button onclick="removeFromCart(${index})" style="background:none; border:none; color:red; cursor:pointer; font-size:16px;"><i class="fa-solid fa-trash"></i></button>
                    </div>
                `;
            });
        }
        if(totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
    }
}

function addToCart(name, price) {
    cart.push({ name, price });
    localStorage.setItem('sadafaCart', JSON.stringify(cart));
    updateCartUI();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('sadafaCart', JSON.stringify(cart));
    updateCartUI();
}

function clearCart() {
    if(confirm('هل أنت متأكدة من تفريغ السلة؟')) {
        cart = [];
        localStorage.setItem('sadafaCart', JSON.stringify(cart));
        updateCartUI();
    }
}

function toggleCart() {
    const popup = document.getElementById('cartPopup');
    if(popup) { 
        popup.classList.toggle('show'); 
        updateCartUI(); 
    }
}

document.addEventListener('DOMContentLoaded', updateCartUI);


// --- 2. قاعدة بيانات المنتجات ---
const allProducts = {
    "j1": { name: "حلق أنثوي ذهبي", price: 25.99, img: "1.jpg.jpeg", desc: "حلق أنثوي ذهبي مزين باللؤلؤ والفصوص الكريستالية على شكل وردة 🎀" },
    "j2": { name: "مجموعة أساور ذهبية", price: 45.00, img: "2.jpg.jpeg", desc: "مجموعة أساور ذهبية بتصميمات متنوعة، مزينة بالورود والفصوص اللامعة والقلوب الوردية. 🎀✨" },
    "j3": { name: "أسورة ذهبية رقيقة", price: 18.50, img: "3.jpg.jpeg", desc: "أسورة ذهبية رقيقة بتصميم الورود الوردية والفصوص اللامعة. 🌸✨" },
    "j4": { name: "سلسلة ذهبية رقيقة", price: 22.00, img: "4.jpg.jpeg", desc: "سلسلة ذهبية رقيقة بتصميم الورود والفراشة، مزينة بفصوص كريستالية لامعة. 🦋✨" },
    "j5": { name: "طقم إكسسوارات ذهبي", price: 55.00, img: "5.jpg.jpeg", desc: "طقم إكسسوارات ذهبي رقيق، مكوّن من سلسلة بدلاية كريستال وحلق بتصميم الأغصان والأحجار الوردية. 🌸✨" },
    "j6": { name: "خاتم فضي بتصميم فيونكة", price: 15.00, img: "6.jpg.jpeg", desc: "خاتم فضي مرصّع بالفصوص اللامعة، بتصميم فيونكة أنيقة في المنتصف. 🎀✨" },
    "j7": { name: "مجموعة خواتم ذهبية", price: 35.00, img: "7.jpg.jpeg", desc: "مجموعة خواتم ذهبية بتصميمات أنيقة، مزينة بفصوص كريستالية وحجر مركزي بيضاوي لامع. 💍✨" },
    "j8": { name: "تشكيلة خواتم ذهبية", price: 30.00, img: "8.jpg.jpeg", desc: "تشكيلة خواتم ذهبية بتصميمات متنوعة، تجمع بين الستايل الكلاسيكي والزخارف النباتية والأحجار الناعمة. 💍✨" },
    "j9": { name: "خاتم فضي مفتوح", price: 12.99, img: "9.jpg.jpeg", desc: "خاتم فضي مفتوح بتصميم الأغصان والأوراق، مزين بفصوص كريستالية لامعة. 🍃✨" },
    "j10": { name: "طقم إكسسوارات يد ذهبي", price: 40.00, img: "10.jpg.jpeg", desc: "طقم إكسسوارات يد ذهبي رقيق، يجمع بين الأساور الرفيعة وخواتم متصلة بسلسلة ناعمة. ✨🤍" },
    "b1": { name: "شنطة يد من اللؤلؤ الأبيض", price: 65.00, img: "11.jpg.jpeg", desc: "شنطة يد صغيرة من اللؤلؤ الأبيض، بتصميم أنيق ومقبض علوي وسلسلة معدنية ذهبية. 🤍✨" },
    "b2": { name: "شنطة يد خرز نبيتي", price: 55.00, img: "12.jpg.jpeg", desc: "شنطة يد خرز باللون النبيتي، بتصميم أنيق ومقبض علوي مزين بالخرز مع سلسلة معدنية جانبية. 🍷✨" },
    "b3": { name: "شنطة يد خرز بيج", price: 58.00, img: "13.jpg.jpeg", desc: "شنطة يد من الخرز باللون البيج، بتصميم أنيق ومقبض علوي مزين بفيونكة قماشية وسلسلة جانبية. 🤎🎀" },
    "b4": { name: "شنطة يد خرز أسود", price: 60.00, img: "14.jpg.jpeg", desc: "شنطة يد من الخرز الأسود، بتصميم أنيق ومقبض علوي مزين بالخرز، مع فيونكة ساتان وسلسلة معدنية ذهبية. 🖤✨" },
    "w1": { name: "طقم ساعة وإسوارة روز جولد", price: 85.00, img: "15.jpg.jpeg", desc: "طقم ساعة وإسوارة بلون روز جولد، بتصميم دائري أنيق مرصع بالكامل بالفصوص البراقة لإطلالة تخطف الأنظار. ✨🤍" },
    "w2": { name: "ساعة يد نسائية فضية", price: 75.00, img: "16.jpg.jpeg", desc: "ساعة يد نسائية باللون الفضي وميناء أسود لامع، بتصميم رقيق مزين بفيونكات وقلوب مرصعة بالفصوص مع سلسلة متدلية أنيقة. ✨🖤" },
    "w3": { name: "ساعة يد نسائية بزهور", price: 78.00, img: "17.jpg.jpeg", desc: "ساعة يد نسائية فضية بتصميم رقيق، مزينة بزهور رقيقة مرصعة بفصوص لامعة مع سلاسل متدلية تمنحك إطلالة ناعمة وأنثوية. ✨🌸" },
    "w4": { name: "ساعة يد روز جولد فخمة", price: 90.00, img: "18.jpg.jpeg", desc: "ساعة يد نسائية بتصميم فخم باللون الروز جولد، مع ميناء عنابى غامق وإطار مرصع بفصوص براقة تضفي لمسة من الأناقة والجاذبية. ✨🍷" }
};

// --- 3. كود صفحة المنتج ---
const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');

if (productId && document.getElementById('pName')) {
    const product = allProducts[productId];
    
    if (product) {
        document.getElementById('pName').textContent = product.name;
        document.getElementById('pPrice').textContent = `$${product.price.toFixed(2)}`;
        document.getElementById('pImage').src = product.img;
        
        const descEl = document.getElementById('productDesc');
        if(descEl) descEl.textContent = product.desc;

        const addBtn = document.getElementById('addBtn');
        addBtn.onclick = () => addToCart(product.name, product.price);
    } else {
        document.getElementById('pName').textContent = "المنتج غير موجود";
    }
}

// --- 4. كود صفحة الأقسام ---
const categoryType = urlParams.get('type');

if (categoryType && document.getElementById('categoryTitle')) {
    const titleEl = document.getElementById('categoryTitle');
    const gridEl = document.getElementById('categoryProducts');
    
    let categoryName = "";
    let categoryKeys = []; 

    if (categoryType === 'bags') {
        categoryName = "قسم الحقائب";
        categoryKeys = ["b1", "b2", "b3", "b4"]; 
    } else if (categoryType === 'jewelry') {
        categoryName = "قسم المجوهرات";
        categoryKeys = ["j1", "j2", "j3", "j4", "j5", "j6", "j7", "j8", "j9", "j10"]; 
    } else if (categoryType === 'watches') {
        categoryName = "قسم الساعات";
        categoryKeys = ["w1", "w2", "w3", "w4"]; 
    } else if (categoryType === 'accessories') {
        categoryName = "قسم الإكسسوارات";
        categoryKeys = ["j6", "w2"]; 
    }

    titleEl.textContent = categoryName;

    if(categoryKeys.length > 0) {
        categoryKeys.forEach(id => {
            const prod = allProducts[id];
            if(prod) {
                gridEl.innerHTML += `
                    <div class="product-card">
                        <img src="${prod.img}" alt="${prod.name}" onclick="window.location.href='product.html?id=${id}'" style="cursor: pointer;">
                        <h3>${prod.name}</h3>
                        <p class="price">$${prod.price.toFixed(2)}</p>
                        <div class="rating">⭐⭐⭐⭐⭐ (4.5)</div>
                        <button class="add-to-cart" onclick="addToCart('${prod.name}', ${prod.price})">أضف إلى السلة</button>
                    </div>
                `;
            }
        });
    }
}

// --- 5. كود عرض كل المنتجات في الصفحة الرئيسية ---
if (document.getElementById('allProductsGrid')) {
    const mainGrid = document.getElementById('allProductsGrid');
    
    for (let id in allProducts) {
        const prod = allProducts[id];
        mainGrid.innerHTML += `
            <div class="product-card">
                <img src="${prod.img}" alt="${prod.name}" onclick="window.location.href='product.html?id=${id}'" style="cursor: pointer;">
                <h3>${prod.name}</h3>
                <p class="price">$${prod.price.toFixed(2)}</p>
                <div class="rating">⭐⭐⭐⭐⭐ (4.5)</div>
                <button class="add-to-cart" onclick="addToCart('${prod.name}', ${prod.price})">أضف إلى السلة</button>
            </div>
        `;
    }
}