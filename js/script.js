// 廖佳贤商城购物展示系统 - JavaScript 主文件

// 全局数据
let currentUser = null;
let products = [];
let cart = [];
let orders = [];
let users = [];

// DOM元素
const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('.nav-link');
const searchInput = document.getElementById('search-input');
const cartCount = document.getElementById('cart-count');
const cartIcon = document.getElementById('cart-icon');
const userBtn = document.getElementById('user-btn');
const userDropdown = document.getElementById('user-dropdown');
const logoutBtn = document.getElementById('logout-btn');
const messageEl = document.getElementById('message');

// 初始化函数
function init() {
    loadData();
    setupEventListeners();
    updateCartCount();
    checkAuth();
    showPage('home');
    renderFeaturedProducts();
    initCarousel();
}

// 加载初始数据
function loadData() {
    // 从localStorage加载数据
    const savedProducts = localStorage.getItem('products');
    const savedCart = localStorage.getItem('cart');
    const savedOrders = localStorage.getItem('orders');
    const savedUsers = localStorage.getItem('users');
    const savedCurrentUser = localStorage.getItem('currentUser');
    
    // 加载商品数据
    if (savedProducts) {
        products = JSON.parse(savedProducts);
    } else {
        // 初始化商品数据
        products = [
            {
                id: 1,
                name: "智能手机 Pro Max",
                description: "最新款旗舰智能手机，配备超强摄像头和长续航电池",
                price: 6999,
                category: "electronics",
                image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1480&q=80",
                stock: 50,
                rating: 4.8,
                reviews: 128
            },
            {
                id: 2,
                name: "无线蓝牙耳机",
                description: "降噪无线蓝牙耳机，高品质音质，舒适佩戴",
                price: 899,
                category: "electronics",
                image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                stock: 100,
                rating: 4.5,
                reviews: 89
            },
            {
                id: 3,
                name: "男士时尚夹克",
                description: "春秋季男士时尚夹克，防水防风，多色可选",
                price: 399,
                category: "clothing",
                image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                stock: 75,
                rating: 4.3,
                reviews: 56
            },
            {
                id: 4,
                name: "女士连衣裙",
                description: "夏季女士优雅连衣裙，舒适面料，时尚设计",
                price: 299,
                category: "clothing",
                image: "https://images.unsplash.com/photo-1567095761054-7a02e69e5c43?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80",
                stock: 60,
                rating: 4.6,
                reviews: 42
            },
            {
                id: 5,
                name: "现代简约沙发",
                description: "现代风格布艺沙发，舒适坐感，多种颜色可选",
                price: 2999,
                category: "home",
                image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                stock: 20,
                rating: 4.7,
                reviews: 31
            },
            {
                id: 6,
                name: "陶瓷餐具套装",
                description: "高级陶瓷餐具套装，包含碗盘杯碟，适合家庭使用",
                price: 199,
                category: "home",
                image: "https://images.unsplash.com/photo-1559054663-e8d23213f55c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80",
                stock: 120,
                rating: 4.4,
                reviews: 67
            },
            {
                id: 7,
                name: "编程入门指南",
                description: "适合初学者的编程入门书籍，涵盖多种编程语言",
                price: 59,
                category: "books",
                image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80",
                stock: 200,
                rating: 4.9,
                reviews: 102
            },
            {
                id: 8,
                name: "运动跑步鞋",
                description: "专业运动跑步鞋，缓震透气，适合多种运动场景",
                price: 499,
                category: "sports",
                image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                stock: 80,
                rating: 4.5,
                reviews: 78
            }
        ];
        localStorage.setItem('products', JSON.stringify(products));
    }
    
    // 加载购物车数据
    if (savedCart) {
        cart = JSON.parse(savedCart);
    } else {
        cart = [];
    }
    
    // 加载订单数据
    if (savedOrders) {
        orders = JSON.parse(savedOrders);
    } else {
        orders = [];
    }
    
    // 加载用户数据
    if (savedUsers) {
        users = JSON.parse(savedUsers);
    } else {
        // 初始化一个测试用户
        users = [
            {
                id: 1,
                username: "测试用户",
                email: "test@example.com",
                password: "123456",
                phone: "13800138000",
                createdAt: new Date().toISOString()
            }
        ];
        localStorage.setItem('users', JSON.stringify(users));
    }
    
    // 加载当前用户
    if (savedCurrentUser) {
        currentUser = JSON.parse(savedCurrentUser);
    }
}

// 保存数据到localStorage
function saveData() {
    localStorage.setItem('products', JSON.stringify(products));
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('orders', JSON.stringify(orders));
    localStorage.setItem('users', JSON.stringify(users));
    
    if (currentUser) {
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
    } else {
        localStorage.removeItem('currentUser');
    }
}

// 设置事件监听器
function setupEventListeners() {
    // 导航链接点击事件
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            showPage(page);
            
            // 更新导航激活状态
            navLinks.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // 购物车图标点击事件
    cartIcon.addEventListener('click', function() {
        if (currentUser) {
            showPage('cart');
            
            // 更新导航激活状态
            navLinks.forEach(nav => nav.classList.remove('active'));
            document.querySelector('[data-page="cart"]').classList.add('active');
        } else {
            showPage('auth');
            showMessage('请先登录', 'error');
        }
    });
    
    // 用户菜单点击事件
    userBtn.addEventListener('click', function() {
        userDropdown.classList.toggle('show');
    });
    
    // 退出登录
    logoutBtn.addEventListener('click', function(e) {
        e.preventDefault();
        currentUser = null;
        saveData();
        checkAuth();
        showPage('home');
        showMessage('已退出登录', 'success');
        userDropdown.classList.remove('show');
        
        // 更新导航激活状态
        navLinks.forEach(nav => nav.classList.remove('active'));
        document.querySelector('[data-page="home"]').classList.add('active');
    });
    
    // 搜索功能
    searchInput.addEventListener('input', debounce(function() {
        const searchTerm = this.value.toLowerCase().trim();
        if (searchTerm.length > 0) {
            const filteredProducts = products.filter(product => 
                product.name.toLowerCase().includes(searchTerm) || 
                product.description.toLowerCase().includes(searchTerm) ||
                product.category.toLowerCase().includes(searchTerm)
            );
            renderProducts(filteredProducts, 'all-products');
            showPage('products');
            
            // 更新导航激活状态
            navLinks.forEach(nav => nav.classList.remove('active'));
            document.querySelector('[data-page="products"]').classList.add('active');
        }
    }, 300));
    
    // 分类点击事件
    document.querySelectorAll('.category').forEach(category => {
        category.addEventListener('click', function(e) {
            e.preventDefault();
            const categoryType = this.getAttribute('data-category');
            const filteredProducts = products.filter(product => 
                product.category === categoryType
            );
            renderProducts(filteredProducts, 'all-products');
            showPage('products');
            
            // 更新导航激活状态
            navLinks.forEach(nav => nav.classList.remove('active'));
            document.querySelector('[data-page="products"]').classList.add('active');
        });
    });
    
    // 登录注册切换
    document.getElementById('login-tab').addEventListener('click', function() {
        switchAuthTab('login');
    });
    
    document.getElementById('register-tab').addEventListener('click', function() {
        switchAuthTab('register');
    });
    
    // 登录表单提交
    document.getElementById('login-form').addEventListener('submit', function(e) {
        e.preventDefault();
        login();
    });
    
    // 注册表单提交
    document.getElementById('register-form').addEventListener('submit', function(e) {
        e.preventDefault();
        register();
    });
    
    // 结算按钮
    document.getElementById('checkout-btn').addEventListener('click', function() {
        if (cart.length === 0) {
            showMessage('购物车为空', 'error');
            return;
        }
        
        if (currentUser) {
            showPage('checkout');
            renderCheckoutSummary();
            
            // 更新导航激活状态
            navLinks.forEach(nav => nav.classList.remove('active'));
        } else {
            showPage('auth');
            showMessage('请先登录', 'error');
        }
    });
    
    // 提交订单
    document.getElementById('checkout-form').addEventListener('submit', function(e) {
        e.preventDefault();
        submitOrder();
    });
    
    // 个人中心标签切换
    document.querySelectorAll('[data-profile-tab]').forEach(tab => {
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            const tabId = this.getAttribute('data-profile-tab');
            switchProfileTab(tabId);
            
            // 更新激活状态
            document.querySelectorAll('[data-profile-tab]').forEach(t => {
                t.classList.remove('active');
            });
            this.classList.add('active');
        });
    });
    
    // 个人信息表单提交
    document.getElementById('profile-form').addEventListener('submit', function(e) {
        e.preventDefault();
        updateProfile();
    });
    
    // 账户安全表单提交
    document.getElementById('security-form').addEventListener('submit', function(e) {
        e.preventDefault();
        changePassword();
    });
    
    // 添加地址按钮
    document.getElementById('add-address-btn').addEventListener('click', function() {
        addAddress();
    });
    
    // 点击其他地方关闭用户下拉菜单
    document.addEventListener('click', function(e) {
        if (!userBtn.contains(e.target) && !userDropdown.contains(e.target)) {
            userDropdown.classList.remove('show');
        }
    });
    
    // 监听页面可见性变化
    document.addEventListener('visibilitychange', function() {
        if (!document.hidden) {
            // 页面重新获得焦点时更新数据
            loadData();
            updateCartCount();
            if (document.getElementById('cart-page').classList.contains('active')) {
                renderCart();
            }
        }
    });
}

// 防抖函数
function debounce(func, wait) {
    let timeout;
    return function() {
        const context = this;
        const args = arguments;
        clearTimeout(timeout);
        timeout = setTimeout(() => {
            func.apply(context, args);
        }, wait);
    };
}

// 初始化轮播图
function initCarousel() {
    const carousel = document.getElementById('carousel');
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.carousel-dot');
    const prevBtn = document.getElementById('prev-slide');
    const nextBtn = document.getElementById('next-slide');
    
    if (!carousel || !slides.length) return;
    
    let currentSlide = 0;
    const slideCount = slides.length;
    
    // 更新轮播图位置
    function updateCarousel() {
        carousel.style.transform = `translateX(-${currentSlide * 100}%)`;
        
        // 更新指示点
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
    }
    
    // 下一张
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slideCount;
        updateCarousel();
    }
    
    // 上一张
    function prevSlide() {
        currentSlide = (currentSlide - 1 + slideCount) % slideCount;
        updateCarousel();
    }
    
    // 自动轮播
    let slideInterval = setInterval(nextSlide, 5000);
    
    // 事件监听
    prevBtn.addEventListener('click', function() {
        prevSlide();
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 5000);
    });
    
    nextBtn.addEventListener('click', function() {
        nextSlide();
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 5000);
    });
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            currentSlide = index;
            updateCarousel();
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, 5000);
        });
    });
    
    // 鼠标悬停暂停轮播
    carousel.parentElement.addEventListener('mouseenter', function() {
        clearInterval(slideInterval);
    });
    
    carousel.parentElement.addEventListener('mouseleave', function() {
        slideInterval = setInterval(nextSlide, 5000);
    });
    
    // 触摸滑动支持
    let startX = 0;
    let endX = 0;
    
    carousel.addEventListener('touchstart', function(e) {
        startX = e.touches[0].clientX;
    });
    
    carousel.addEventListener('touchend', function(e) {
        endX = e.changedTouches[0].clientX;
        const diffX = startX - endX;
        
        if (Math.abs(diffX) > 50) {
            if (diffX > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
    });
}

// 显示页面
function showPage(pageName) {
    // 隐藏所有页面
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // 显示目标页面
    const targetPage = document.getElementById(`${pageName}-page`);
    if (targetPage) {
        targetPage.classList.add('active');
        
        // 特殊页面处理
        switch(pageName) {
            case 'home':
                renderFeaturedProducts();
                break;
            case 'products':
                renderProducts(products, 'all-products');
                break;
            case 'cart':
                renderCart();
                break;
            case 'orders':
                renderOrders();
                break;
            case 'profile':
                if (!currentUser) {
                    showPage('auth');
                    showMessage('请先登录', 'error');
                    return;
                }
                updateProfileDisplay();
                break;
        }
    }
}

// 渲染推荐商品
function renderFeaturedProducts() {
    const featuredProducts = products.slice(0, 6); // 取前6个作为推荐商品
    renderProducts(featuredProducts, 'featured-products');
}

// 渲染商品列表
function renderProducts(productList, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    if (!productList || productList.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="grid-column: 1/-1;">
                <i class="fas fa-search"></i>
                <h3>未找到相关商品</h3>
                <p>请尝试其他搜索关键词或分类</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = productList.map(product => `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-img">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${product.stock < 10 ? '<div class="stock-badge">仅剩${product.stock}件</div>' : ''}
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-desc">${product.description}</p>
                <div class="product-meta" style="margin-top: 10px; margin-bottom: 10px;">
                    <span class="rating">
                        <i class="fas fa-star" style="color: #ffd166;"></i>
                        ${product.rating} (${product.reviews})
                    </span>
                    <span class="stock">
                        <i class="fas fa-box"></i>
                        库存: ${product.stock}
                    </span>
                </div>
                <div class="product-price">
                    <div class="price">¥${product.price.toFixed(2)}</div>
                    <button class="add-to-cart" data-product-id="${product.id}" ${product.stock === 0 ? 'disabled style="opacity: 0.5; cursor: not-allowed;"' : ''}>
                        <i class="fas fa-cart-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // 添加商品点击事件
    container.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.add-to-cart')) {
                const productId = parseInt(this.getAttribute('data-product-id'));
                showProductDetail(productId);
            }
        });
    });
    
    // 添加购物车按钮点击事件
    container.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const productId = parseInt(this.getAttribute('data-product-id'));
            addToCart(productId);
        });
    });
}

// 显示商品详情
function showProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) {
        showMessage('商品不存在', 'error');
        return;
    }
    
    const detailPage = document.getElementById('product-detail-page');
    detailPage.innerHTML = `
        <div class="product-detail">
            <div class="product-detail-img">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-detail-info">
                <h1 class="product-detail-title">${product.name}</h1>
                <div class="product-detail-price">¥${product.price.toFixed(2)}</div>
                
                <div class="product-meta" style="margin-bottom: 20px;">
                    <div class="meta-item">
                        <i class="fas fa-star" style="color: #ffd166;"></i>
                        <span>${product.rating} 分 (${product.reviews}条评价)</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-box"></i>
                        <span>库存: ${product.stock}件</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-tag"></i>
                        <span>${getCategoryName(product.category)}</span>
                    </div>
                </div>
                
                <p class="product-detail-desc">${product.description}</p>
                
                <div class="product-meta">
                    <div class="meta-item">
                        <i class="fas fa-shipping-fast"></i>
                        <span>全场满99元包邮</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-undo"></i>
                        <span>7天无理由退货</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-shield-alt"></i>
                        <span>正品保障</span>
                    </div>
                </div>
                
                ${product.stock > 0 ? `
                    <div class="quantity-selector">
                        <button class="quantity-btn" id="decrease-quantity">-</button>
                        <input type="text" class="quantity-input" id="product-quantity" value="1" min="1" max="${product.stock}">
                        <button class="quantity-btn" id="increase-quantity">+</button>
                    </div>
                    
                    <div style="display: flex; gap: 15px; margin-top: 30px;">
                        <button class="btn" id="add-to-cart-detail" data-product-id="${product.id}" style="flex: 1;">
                            <i class="fas fa-cart-plus"></i> 加入购物车
                        </button>
                        <button class="btn" style="background-color: #666; flex: 1;" onclick="showPage('products')">
                            <i class="fas fa-arrow-left"></i> 返回商品列表
                        </button>
                    </div>
                ` : `
                    <div style="background-color: #ffe6e6; color: #ff6b6b; padding: 15px; border-radius: 8px; margin: 30px 0; text-align: center;">
                        <i class="fas fa-exclamation-triangle"></i> 该商品暂时缺货
                    </div>
                    <button class="btn" style="background-color: #666; width: 100%;" onclick="showPage('products')">
                        <i class="fas fa-arrow-left"></i> 返回商品列表
                    </button>
                `}
            </div>
        </div>
    `;
    
    if (product.stock > 0) {
        // 数量选择器事件
        document.getElementById('decrease-quantity').addEventListener('click', function() {
            const quantityInput = document.getElementById('product-quantity');
            let quantity = parseInt(quantityInput.value) || 1;
            if (quantity > 1) {
                quantityInput.value = quantity - 1;
            }
        });
        
        document.getElementById('increase-quantity').addEventListener('click', function() {
            const quantityInput = document.getElementById('product-quantity');
            let quantity = parseInt(quantityInput.value) || 1;
            if (quantity < product.stock) {
                quantityInput.value = quantity + 1;
            } else {
                showMessage(`库存不足，最多可购买${product.stock}件`, 'warning');
            }
        });
        
        // 加入购物车按钮事件
        document.getElementById('add-to-cart-detail').addEventListener('click', function() {
            const quantity = parseInt(document.getElementById('product-quantity').value) || 1;
            if (quantity > product.stock) {
                showMessage(`库存不足，最多可购买${product.stock}件`, 'warning');
                return;
            }
            addToCart(productId, quantity);
        });
    }
    
    showPage('product-detail');
}

// 获取分类名称
function getCategoryName(category) {
    const categories = {
        'electronics': '电子产品',
        'clothing': '服装服饰',
        'home': '家居用品',
        'books': '图书音像',
        'sports': '运动户外',
        'beauty': '美妆护肤'
    };
    return categories[category] || category;
}

// 添加到购物车
function addToCart(productId, quantity = 1) {
    if (!currentUser) {
        showPage('auth');
        showMessage('请先登录', 'error');
        return;
    }
    
    const product = products.find(p => p.id === productId);
    if (!product) {
        showMessage('商品不存在', 'error');
        return;
    }
    
    if (product.stock < quantity) {
        showMessage(`库存不足，仅剩${product.stock}件`, 'warning');
        return;
    }
    
    const existingItem = cart.find(item => item.productId === productId);
    
    if (existingItem) {
        const newQuantity = existingItem.quantity + quantity;
        if (newQuantity > product.stock) {
            showMessage(`库存不足，最多可购买${product.stock}件`, 'warning');
            return;
        }
        existingItem.quantity = newQuantity;
    } else {
        cart.push({
            productId: productId,
            quantity: quantity,
            addedAt: new Date().toISOString()
        });
    }
    
    // 更新商品库存（模拟）
    product.stock -= quantity;
    
    saveData();
    updateCartCount();
    showMessage(`已添加${product.name}到购物车`, 'success');
    
    // 如果当前在购物车页面，刷新购物车显示
    if (document.getElementById('cart-page').classList.contains('active')) {
        renderCart();
    }
    
    // 如果当前在商品详情页，更新库存显示
    if (document.getElementById('product-detail-page').classList.contains('active')) {
        const stockElement = document.querySelector('.product-detail-info .meta-item:nth-child(2) span');
        if (stockElement) {
            stockElement.textContent = `库存: ${product.stock}件`;
        }
    }
}

// 更新购物车数量显示
function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// 渲染购物车
function renderCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalPrice = document.getElementById('cart-total-price');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-state" style="grid-column: 1/-1;">
                <i class="fas fa-shopping-cart"></i>
                <h3>购物车是空的</h3>
                <p>快去挑选喜欢的商品吧</p>
                <a href="#" class="btn nav-link" data-page="products" style="margin-top: 20px;">去购物</a>
            </div>
        `;
        cartTotalPrice.textContent = '0.00';
        return;
    }
    
    let totalPrice = 0;
    let cartItemsHTML = '';
    
    cart.forEach(item => {
        const product = products.find(p => p.id === item.productId);
        if (!product) return;
        
        const itemTotal = product.price * item.quantity;
        totalPrice += itemTotal;
        
        cartItemsHTML += `
            <div class="cart-item" data-product-id="${product.id}">
                <div class="cart-product">
                    <div class="cart-product-img">
                        <img src="${product.image}" alt="${product.name}" loading="lazy">
                    </div>
                    <div>
                        <div class="cart-product-title">${product.name}</div>
                        <div class="cart-product-desc">${product.description.substring(0, 50)}...</div>
                    </div>
                </div>
                <div class="cart-price">¥${product.price.toFixed(2)}</div>
                <div class="cart-quantity">
                    <button class="decrease-quantity" data-product-id="${product.id}">-</button>
                    <span>${item.quantity}</span>
                    <button class="increase-quantity" data-product-id="${product.id}">+</button>
                </div>
                <div class="cart-item-total">¥${itemTotal.toFixed(2)}</div>
                <div>
                    <button class="cart-remove" data-product-id="${product.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    });
    
    cartItemsContainer.innerHTML = cartItemsHTML;
    cartTotalPrice.textContent = totalPrice.toFixed(2);
    
    // 添加购物车项目事件
    cartItemsContainer.querySelectorAll('.decrease-quantity').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-product-id'));
            updateCartItemQuantity(productId, -1);
        });
    });
    
    cartItemsContainer.querySelectorAll('.increase-quantity').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-product-id'));
            updateCartItemQuantity(productId, 1);
        });
    });
    
    cartItemsContainer.querySelectorAll('.cart-remove').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-product-id'));
            removeFromCart(productId);
        });
    });
}

// 更新购物车商品数量
function updateCartItemQuantity(productId, change) {
    const item = cart.find(item => item.productId === productId);
    if (!item) return;
    
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const newQuantity = item.quantity + change;
    
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    if (newQuantity > product.stock + item.quantity) {
        showMessage(`库存不足，最多可购买${product.stock + item.quantity}件`, 'warning');
        return;
    }
    
    // 更新商品库存（模拟）
    product.stock -= change;
    item.quantity = newQuantity;
    
    saveData();
    updateCartCount();
    renderCart();
}

// 从购物车移除商品
function removeFromCart(productId) {
    const item = cart.find(item => item.productId === productId);
    if (!item) return;
    
    const product = products.find(p => p.id === productId);
    if (product) {
        // 恢复商品库存（模拟）
        product.stock += item.quantity;
    }
    
    cart = cart.filter(item => item.productId !== productId);
    saveData();
    updateCartCount();
    renderCart();
    showMessage('商品已从购物车移除', 'success');
}

// 渲染结算摘要
function renderCheckoutSummary() {
    const checkoutSummary = document.getElementById('checkout-summary');
    const orderTotal = document.getElementById('order-total');
    
    let totalPrice = 0;
    let summaryHTML = '';
    
    cart.forEach(item => {
        const product = products.find(p => p.id === item.productId);
        if (!product) return;
        
        const itemTotal = product.price * item.quantity;
        totalPrice += itemTotal;
        
        summaryHTML += `
            <div class="order-summary-item">
                <div>${product.name} x ${item.quantity}</div>
                <div>¥${itemTotal.toFixed(2)}</div>
            </div>
        `;
    });
    
    // 添加运费
    const shippingFee = totalPrice >= 99 ? 0 : 10;
    totalPrice += shippingFee;
    
    summaryHTML += `
        <div class="order-summary-item">
            <div>运费</div>
            <div>${shippingFee === 0 ? '免运费' : '¥' + shippingFee.toFixed(2)}</div>
        </div>
    `;
    
    checkoutSummary.innerHTML = summaryHTML;
    orderTotal.textContent = totalPrice.toFixed(2);
    
    // 自动填充用户信息
    if (currentUser) {
        document.getElementById('name').value = currentUser.username || '';
        document.getElementById('phone').value = currentUser.phone || '';
    }
}

// 提交订单
function submitOrder() {
    if (cart.length === 0) {
        showMessage('购物车为空', 'error');
        return;
    }
    
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();
    const payment = document.getElementById('payment').value;
    
    // 表单验证
    if (!name) {
        showMessage('请输入收货人姓名', 'error');
        return;
    }
    
    if (!phone) {
        showMessage('请输入手机号', 'error');
        return;
    }
    
    if (!/^1[3-9]\d{9}$/.test(phone)) {
        showMessage('请输入有效的手机号', 'error');
        return;
    }
    
    if (!address) {
        showMessage('请输入收货地址', 'error');
        return;
    }
    
    // 计算订单总价
    let totalPrice = 0;
    const orderItems = [];
    
    cart.forEach(item => {
        const product = products.find(p => p.id === item.productId);
        if (!product) return;
        
        const itemTotal = product.price * item.quantity;
        totalPrice += itemTotal;
        
        orderItems.push({
            productId: product.id,
            name: product.name,
            price: product.price,
            quantity: item.quantity,
            image: product.image
        });
    });
    
    // 添加运费
    const shippingFee = totalPrice >= 99 ? 0 : 10;
    totalPrice += shippingFee;
    
    // 创建订单
    const order = {
        id: 'ORD' + Date.now(),
        userId: currentUser.id,
        items: orderItems,
        totalPrice: totalPrice,
        shippingFee: shippingFee,
        shippingInfo: {
            name: name,
            phone: phone,
            address: address
        },
        paymentMethod: payment,
        status: 'pending',
        createdAt: new Date().toISOString(),
        estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString() // 3天后
    };
    
    // 模拟AJAX请求
    setTimeout(() => {
        orders.unshift(order); // 添加到订单列表开头
        cart = []; // 清空购物车
        
        saveData();
        updateCartCount();
        
        showMessage('订单提交成功！订单号: ' + order.id, 'success');
        showPage('orders');
        
        // 更新导航激活状态
        navLinks.forEach(nav => nav.classList.remove('active'));
        document.querySelector('[data-page="orders"]').classList.add('active');
        
        // 清空表单
        document.getElementById('checkout-form').reset();
    }, 1000);
}

// 渲染订单
function renderOrders() {
    const orderList = document.getElementById('order-list');
    
    if (!currentUser) {
        orderList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-clipboard-list"></i>
                <h3>请先登录查看订单</h3>
                <button class="btn nav-link" data-page="auth" style="margin-top: 20px;">去登录</button>
            </div>
        `;
        return;
    }
    
    const userOrders = orders.filter(order => order.userId === currentUser.id);
    
    if (userOrders.length === 0) {
        orderList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-clipboard-list"></i>
                <h3>暂无订单</h3>
                <p>快去挑选喜欢的商品吧</p>
                <button class="btn nav-link" data-page="products" style="margin-top: 20px;">去购物</button>
            </div>
        `;
        return;
    }
    
    let ordersHTML = '';
    
    userOrders.forEach(order => {
        const statusText = {
            'pending': '待处理',
            'processing': '处理中',
            'shipped': '已发货',
            'delivered': '已送达',
            'cancelled': '已取消'
        }[order.status] || order.status;
        
        const statusClass = {
            'pending': 'warning',
            'processing': 'secondary',
            'shipped': 'secondary',
            'delivered': 'success',
            'cancelled': 'error'
        }[order.status] || '';
        
        const orderDate = new Date(order.createdAt);
        const deliveryDate = new Date(order.estimatedDelivery);
        
        ordersHTML += `
            <div class="cart-container" style="margin-bottom: 30px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; padding-bottom: 15px; border-bottom: 2px solid var(--gray); flex-wrap: wrap; gap: 15px;">
                    <div>
                        <strong>订单号: ${order.id}</strong>
                        <div style="font-size: 14px; color: #666; margin-top: 5px;">
                            ${orderDate.toLocaleDateString()} ${orderDate.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </div>
                    </div>
                    <div>
                        <span class="btn" style="background-color: var(--${statusClass}); padding: 5px 15px; font-size: 14px; cursor: default;">
                            ${statusText}
                        </span>
                    </div>
                </div>
                
                ${order.items.map(item => `
                    <div style="display: flex; align-items: center; padding: 15px 0; border-bottom: 1px solid #f0f0f0;">
                        <div style="width: 60px; height: 60px; border-radius: 8px; overflow: hidden; margin-right: 15px; flex-shrink: 0;">
                            <img src="${item.image}" alt="${item.name}" style="width: 100%; height: 100%; object-fit: cover;">
                        </div>
                        <div style="flex: 1;">
                            <div style="font-weight: 600;">${item.name}</div>
                            <div style="color: #666; font-size: 14px;">单价: ¥${item.price.toFixed(2)} × ${item.quantity}</div>
                        </div>
                        <div style="font-weight: 600; color: var(--primary);">¥${(item.price * item.quantity).toFixed(2)}</div>
                    </div>
                `).join('')}
                
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 20px; padding-top: 15px; border-top: 2px solid var(--gray); flex-wrap: wrap; gap: 15px;">
                    <div>
                        <div style="font-size: 14px; color: #666;">收货人: ${order.shippingInfo.name}</div>
                        <div style="font-size: 14px; color: #666;">联系电话: ${order.shippingInfo.phone}</div>
                        <div style="font-size: 14px; color: #666; margin-top: 5px;">收货地址: ${order.shippingInfo.address}</div>
                        <div style="font-size: 14px; color: #666; margin-top: 5px;">预计送达: ${deliveryDate.toLocaleDateString()}</div>
                    </div>
                    <div style="text-align: right;">
                        <div style="font-size: 14px; color: #666;">支付方式: ${getPaymentMethodName(order.paymentMethod)}</div>
                        <div style="font-size: 14px; color: #666;">运费: ${order.shippingFee === 0 ? '免运费' : '¥' + order.shippingFee.toFixed(2)}</div>
                        <div style="font-size: 24px; font-weight: 700; color: var(--primary); margin-top: 5px;">¥${order.totalPrice.toFixed(2)}</div>
                    </div>
                </div>
            </div>
        `;
    });
    
    orderList.innerHTML = ordersHTML;
}

// 获取支付方式名称
function getPaymentMethodName(method) {
    const methods = {
        'alipay': '支付宝',
        'wechat': '微信支付',
        'card': '银行卡',
        'cash': '货到付款'
    };
    return methods[method] || method;
}

// 切换认证标签
function switchAuthTab(tab) {
    document.querySelectorAll('.auth-tab').forEach(t => {
        t.classList.remove('active');
    });
    
    document.querySelectorAll('.auth-form').forEach(form => {
        form.classList.remove('active');
    });
    
    if (tab === 'login') {
        document.getElementById('login-tab').classList.add('active');
        document.getElementById('login-form').classList.add('active');
    } else {
        document.getElementById('register-tab').classList.add('active');
        document.getElementById('register-form').classList.add('active');
    }
}

// 登录功能
function login() {
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value.trim();
    
    // 表单验证
    if (!email) {
        showMessage('请输入邮箱', 'error');
        return;
    }
    
    if (!password) {
        showMessage('请输入密码', 'error');
        return;
    }
    
    // 模拟AJAX请求
    setTimeout(() => {
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            currentUser = {
                id: user.id,
                username: user.username,
                email: user.email,
                phone: user.phone || ''
            };
            
            saveData();
            checkAuth();
            showPage('home');
            showMessage('登录成功！', 'success');
            
            // 更新导航激活状态
            navLinks.forEach(nav => nav.classList.remove('active'));
            document.querySelector('[data-page="home"]').classList.add('active');
            
            // 清空表单
            document.getElementById('login-form').reset();
        } else {
            showMessage('邮箱或密码错误', 'error');
        }
    }, 500);
}

// 注册功能
function register() {
    const username = document.getElementById('register-username').value.trim();
    const email = document.getElementById('register-email').value.trim();
    const password = document.getElementById('register-password').value.trim();
    const confirmPassword = document.getElementById('register-confirm-password').value.trim();
    
    // 表单验证
    if (!username) {
        showMessage('请输入用户名', 'error');
        return;
    }
    
    if (!email) {
        showMessage('请输入邮箱', 'error');
        return;
    }
    
    if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
        showMessage('请输入有效的邮箱地址', 'error');
        return;
    }
    
    if (!password) {
        showMessage('请输入密码', 'error');
        return;
    }
    
    if (password.length < 6) {
        showMessage('密码长度至少6位', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showMessage('两次输入的密码不一致', 'error');
        return;
    }
    
    // 模拟AJAX请求
    setTimeout(() => {
        // 检查邮箱是否已注册
        if (users.find(u => u.email === email)) {
            showMessage('该邮箱已注册', 'error');
            return;
        }
        
        // 创建新用户
        const newUser = {
            id: Date.now(),
            username: username,
            email: email,
            password: password,
            phone: '',
            createdAt: new Date().toISOString()
        };
        
        users.push(newUser);
        
        currentUser = {
            id: newUser.id,
            username: newUser.username,
            email: newUser.email,
            phone: newUser.phone
        };
        
        saveData();
        checkAuth();
        showPage('home');
        showMessage('注册成功！已自动登录', 'success');
        
        // 更新导航激活状态
        navLinks.forEach(nav => nav.classList.remove('active'));
        document.querySelector('[data-page="home"]').classList.add('active');
        
        // 清空表单
        document.getElementById('register-form').reset();
    }, 500);
}

// 检查认证状态
function checkAuth() {
    const authPage = document.getElementById('auth-page');
    
    if (currentUser) {
        // 用户已登录
        authPage.style.display = 'none';
        updateProfileDisplay();
    } else {
        // 用户未登录
        authPage.style.display = 'block';
        document.getElementById('profile-name').textContent = '用户';
        document.getElementById('profile-email').textContent = '未登录';
        document.getElementById('profile-avatar').textContent = 'U';
    }
}

// 更新个人信息显示
function updateProfileDisplay() {
    if (!currentUser) return;
    
    document.getElementById('profile-name').textContent = currentUser.username;
    document.getElementById('profile-email').textContent = currentUser.email;
    document.getElementById('profile-avatar').textContent = currentUser.username.charAt(0).toUpperCase();
    document.getElementById('profile-username').value = currentUser.username;
    document.getElementById('profile-email-input').value = currentUser.email;
    document.getElementById('profile-phone').value = currentUser.phone || '';
    
    // 渲染个人中心的订单
    renderProfileOrders();
    // 渲染地址列表
    renderAddressList();
}

// 更新个人资料
function updateProfile() {
    const username = document.getElementById('profile-username').value.trim();
    const email = document.getElementById('profile-email-input').value.trim();
    const phone = document.getElementById('profile-phone').value.trim();
    
    // 表单验证
    if (!username) {
        showMessage('用户名不能为空', 'error');
        return;
    }
    
    if (!email) {
        showMessage('邮箱不能为空', 'error');
        return;
    }
    
    if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
        showMessage('请输入有效的邮箱地址', 'error');
        return;
    }
    
    // 更新当前用户信息
    const oldEmail = currentUser.email;
    currentUser.username = username;
    currentUser.email = email;
    currentUser.phone = phone;
    
    // 更新用户数据
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    
    if (userIndex !== -1) {
        // 检查邮箱是否被其他用户使用
        if (email !== oldEmail && users.some(u => u.email === email && u.id !== currentUser.id)) {
            showMessage('该邮箱已被其他用户使用', 'error');
            // 恢复原邮箱
            currentUser.email = oldEmail;
            document.getElementById('profile-email-input').value = oldEmail;
            return;
        }
        
        users[userIndex].username = username;
        users[userIndex].email = email;
        users[userIndex].phone = phone;
    }
    
    saveData();
    updateProfileDisplay();
    showMessage('个人信息已更新', 'success');
}

// 修改密码
function changePassword() {
    const currentPassword = document.getElementById('current-password').value.trim();
    const newPassword = document.getElementById('new-password').value.trim();
    const confirmPassword = document.getElementById('confirm-password').value.trim();
    
    // 表单验证
    if (!currentPassword) {
        showMessage('请输入当前密码', 'error');
        return;
    }
    
    if (!newPassword) {
        showMessage('请输入新密码', 'error');
        return;
    }
    
    if (newPassword.length < 6) {
        showMessage('新密码长度至少6位', 'error');
        return;
    }
    
    if (newPassword !== confirmPassword) {
        showMessage('两次输入的新密码不一致', 'error');
        return;
    }
    
    // 获取用户数据
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    
    if (userIndex === -1) {
        showMessage('用户不存在', 'error');
        return;
    }
    
    // 验证当前密码
    if (users[userIndex].password !== currentPassword) {
        showMessage('当前密码错误', 'error');
        return;
    }
    
    // 更新密码
    users[userIndex].password = newPassword;
    saveData();
    
    // 清空表单
    document.getElementById('current-password').value = '';
    document.getElementById('new-password').value = '';
    document.getElementById('confirm-password').value = '';
    
    showMessage('密码修改成功', 'success');
}

// 切换个人中心标签
function switchProfileTab(tabId) {
    document.querySelectorAll('.profile-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    document.getElementById(`${tabId}-tab`).classList.add('active');
}

// 渲染个人中心的订单
function renderProfileOrders() {
    const profileOrders = document.getElementById('profile-orders');
    
    if (!currentUser) {
        profileOrders.innerHTML = '<p>请先登录</p>';
        return;
    }
    
    const userOrders = orders.filter(order => order.userId === currentUser.id).slice(0, 5); // 只显示最近5个
    
    if (userOrders.length === 0) {
        profileOrders.innerHTML = '<p>暂无订单</p>';
        return;
    }
    
    let ordersHTML = '';
    
    userOrders.forEach(order => {
        const statusText = {
            'pending': '待处理',
            'processing': '处理中',
            'shipped': '已发货',
            'delivered': '已送达',
            'cancelled': '已取消'
        }[order.status] || order.status;
        
        ordersHTML += `
            <div style="padding: 15px; border-radius: 8px; background-color: #f9f9f9; margin-bottom: 15px; border: 1px solid #eee;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 10px; align-items: center;">
                    <div>
                        <strong>订单号: ${order.id}</strong>
                        <div style="font-size: 14px; color: #666;">${new Date(order.createdAt).toLocaleDateString()}</div>
                    </div>
                    <div>
                        <span style="background-color: var(--primary); color: white; padding: 3px 10px; border-radius: 15px; font-size: 12px;">
                            ${statusText}
                        </span>
                    </div>
                </div>
                <div style="font-size: 18px; font-weight: 700; color: var(--primary); text-align: right;">
                    ¥${order.totalPrice.toFixed(2)}
                </div>
            </div>
        `;
    });
    
    profileOrders.innerHTML = ordersHTML;
}

// 渲染地址列表
function renderAddressList() {
    const addressList = document.getElementById('address-list');
    
    if (!currentUser) {
        addressList.innerHTML = '<p>请先登录</p>';
        return;
    }
    
    // 从localStorage获取用户地址
    const userAddresses = JSON.parse(localStorage.getItem(`addresses_${currentUser.id}`) || '[]');
    
    if (userAddresses.length === 0) {
        addressList.innerHTML = '<p>暂无收货地址</p>';
        return;
    }
    
    let addressesHTML = '';
    
    userAddresses.forEach((address, index) => {
        addressesHTML += `
            <div style="padding: 15px; border-radius: 8px; border: 1px solid var(--gray); margin-bottom: 15px; display: flex; justify-content: space-between; align-items: center; background-color: #fafafa;">
                <div>
                    <div><strong>${address.name}</strong> ${address.phone}</div>
                    <div style="color: #666; margin-top: 5px;">${address.address}</div>
                </div>
                <div>
                    <button style="background: none; border: none; color: var(--primary); cursor: pointer; margin-left: 10px;" onclick="deleteAddress(${index})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    });
    
    addressList.innerHTML = addressesHTML;
}

// 添加地址
function addAddress() {
    const name = prompt('请输入收货人姓名：');
    if (!name || name.trim() === '') {
        showMessage('收货人姓名不能为空', 'error');
        return;
    }
    
    const phone = prompt('请输入联系电话：');
    if (!phone || phone.trim() === '') {
        showMessage('联系电话不能为空', 'error');
        return;
    }
    
    if (!/^1[3-9]\d{9}$/.test(phone.trim())) {
        showMessage('请输入有效的手机号', 'error');
        return;
    }
    
    const address = prompt('请输入详细地址：');
    if (!address || address.trim() === '') {
        showMessage('详细地址不能为空', 'error');
        return;
    }
    
    const userAddresses = JSON.parse(localStorage.getItem(`addresses_${currentUser.id}`) || '[]');
    
    userAddresses.push({
        name: name.trim(),
        phone: phone.trim(),
        address: address.trim()
    });
    
    localStorage.setItem(`addresses_${currentUser.id}`, JSON.stringify(userAddresses));
    renderAddressList();
    showMessage('地址添加成功', 'success');
}

// 删除地址
function deleteAddress(index) {
    if (!confirm('确定要删除这个地址吗？')) return;
    
    const userAddresses = JSON.parse(localStorage.getItem(`addresses_${currentUser.id}`) || '[]');
    if (index >= 0 && index < userAddresses.length) {
        userAddresses.splice(index, 1);
        localStorage.setItem(`addresses_${currentUser.id}`, JSON.stringify(userAddresses));
        renderAddressList();
        showMessage('地址已删除', 'success');
    }
}

// 显示消息提示
function showMessage(text, type) {
    messageEl.textContent = text;
    messageEl.className = `message ${type}`;
    messageEl.style.display = 'block';
    
    setTimeout(() => {
        messageEl.style.display = 'none';
    }, 3000);
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', init);

// 导出函数供HTML内联事件使用
window.showPage = showPage;
window.deleteAddress = deleteAddress;