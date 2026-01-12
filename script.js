class OrderApp {
    constructor() {
        this.menuItems = [
            { id: 1, name: '牛肉', price: 45, image: '🥩', category: '肉类' },
            { id: 2, name: '猪肉', price: 32, image: '🐷', category: '肉类' },
            { id: 3, name: '鸡肉', price: 28, image: '🐔', category: '肉类' },
            { id: 4, name: '羊肉', price: 52, image: '🐑', category: '肉类' },
            { id: 5, name: '排骨', price: 38, image: '🍖', category: '肉类' },
            { id: 6, name: '五花肉', price: 35, image: '🥓', category: '肉类' },
            { id: 25, name: '鸭肉', price: 36, image: '🦆', category: '肉类' },
            { id: 7, name: '青菜', price: 12, image: '🥬', category: '蔬菜' },
            { id: 8, name: '白菜', price: 8, image: '🥬', category: '蔬菜' },
            { id: 9, name: '土豆', price: 6, image: '🥔', category: '蔬菜' },
            { id: 10, name: '胡萝卜', price: 5, image: '🥕', category: '蔬菜' },
            { id: 11, name: '西红柿', price: 10, image: '🍅', category: '蔬菜' },
            { id: 12, name: '黄瓜', price: 8, image: '🥒', category: '蔬菜' },
            { id: 13, name: '茄子', price: 9, image: '🍆', category: '蔬菜' },
            { id: 14, name: '青椒', price: 12, image: '🫑', category: '蔬菜' },
            { id: 26, name: '蒜苔', price: 15, image: '🌱', category: '蔬菜' },
            { id: 15, name: '鱼', price: 42, image: '🐟', category: '海鲜' },
            { id: 16, name: '虾', price: 58, image: '🦐', category: '海鲜' },
            { id: 17, name: '蟹', price: 68, image: '🦀', category: '海鲜' },
            { id: 18, name: '鸡蛋', price: 15, image: '🥚', category: '蛋类' },
            { id: 27, name: '鸭蛋', price: 18, image: '🥚', category: '蛋类' },
            { id: 19, name: '豆腐', price: 8, image: '🧈', category: '豆制品' },
            { id: 20, name: '米饭', price: 3, image: '🍚', category: '主食' },
            { id: 21, name: '面条', price: 5, image: '🍜', category: '主食' },
            { id: 22, name: '葱', price: 4, image: '🧅', category: '调味品' },
            { id: 23, name: '姜', price: 6, image: '🧄', category: '调味品' },
            { id: 24, name: '蒜', price: 5, image: '🧄', category: '调味品' },
            { id: 28, name: '辣椒', price: 7, image: '🌶️', category: '调味品' }
        ];
        
        this.cart = [];
        this.init();
    }

    init() {
        this.currentCategory = 'all';
        this.searchQuery = '';
        this.renderMenu();
        this.renderCart();
        this.bindEvents();
    }

    renderMenu() {
        const menuList = document.getElementById('menuList');
        menuList.innerHTML = '';

        const filteredItems = this.getFilteredItems();

        if (filteredItems.length === 0) {
            menuList.innerHTML = '<div class="no-results">没有找到符合条件的菜品</div>';
            return;
        }

        filteredItems.forEach(item => {
            const menuItem = document.createElement('div');
            menuItem.className = 'menu-item';
            menuItem.innerHTML = `
                <div class="menu-item-content">
                    <div class="menu-item-icon">${item.image}</div>
                    <h3>${item.name}</h3>
                    <span class="item-category">${item.category}</span>
                </div>
                <button class="add-btn" data-id="${item.id}" title="加入购物车">+</button>
            `;
            menuList.appendChild(menuItem);
        });
    }

    getFilteredItems() {
        let filtered = this.menuItems;

        // 分类筛选
        if (this.currentCategory !== 'all') {
            filtered = filtered.filter(item => item.category === this.currentCategory);
        }

        // 搜索筛选
        if (this.searchQuery.trim()) {
            const query = this.searchQuery.toLowerCase().trim();
            filtered = filtered.filter(item => 
                item.name.toLowerCase().includes(query) ||
                item.category.toLowerCase().includes(query)
            );
        }

        return filtered;
    }

    renderCart() {
        const cartItems = document.getElementById('cartItems');
        const placeOrderBtn = document.getElementById('placeOrder');
        const placeOrderCollapsedBtn = document.getElementById('placeOrderCollapsed');

        if (this.cart.length === 0) {
            cartItems.innerHTML = '<div class="empty-cart">购物车为空，请选择菜品</div>';
            // 不再禁用按钮，而是在placeOrder方法中处理空购物车的情况
            return;
        }

        cartItems.innerHTML = '';

        this.cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-info">
                    <div class="cart-item-icon">${item.image}</div>
                    <div class="cart-item-name">${item.name}</div>
                </div>
                <div class="quantity-controls">
                    <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn increase" data-id="${item.id}">+</button>
                </div>
            `;
            cartItems.appendChild(cartItem);
        });
    }

    addToCart(itemId) {
        const menuItem = this.menuItems.find(item => item.id === itemId);
        if (!menuItem) return;

        const existingItem = this.cart.find(item => item.id === itemId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({
                ...menuItem,
                quantity: 1
            });
        }

        this.renderCart();
        this.showNotification(`${menuItem.name} 已添加到购物车`);
    }

    removeFromCart(itemId) {
        this.cart = this.cart.filter(item => item.id !== itemId);
        this.renderCart();
        this.showNotification('菜品已从购物车移除');
    }

    updateQuantity(itemId, change) {
        const item = this.cart.find(item => item.id === itemId);
        if (!item) return;

        item.quantity += change;
        
        if (item.quantity <= 0) {
            this.removeFromCart(itemId);
        } else {
            this.renderCart();
        }
    }



    placeOrder() {
        if (this.cart.length === 0) {
            this.showNotification('购物车为空，请先选择菜品');
            return;
        }

        const orderDetails = this.cart.map(item => 
            `${item.name} × ${item.quantity}`
        ).join('\n');

        const message = `恭喜下单成功咯，请复制以下信息发送给最爱你的人：\n\n${orderDetails}`;
        
        // 创建自定义弹窗
        this.showOrderSuccessModal(message, orderDetails);
        
        this.cart = [];
        this.renderCart();
    }

    showOrderSuccessModal(message, orderDetails) {
        // 创建模态框背景
        const modalOverlay = document.createElement('div');
        modalOverlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 2000;
            animation: fadeIn 0.3s ease;
        `;

        // 创建模态框内容
        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: white;
            padding: 30px;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            max-width: 500px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
        `;

        // 创建消息内容
        const messageDiv = document.createElement('div');
        messageDiv.style.cssText = `
            margin-bottom: 20px;
            color: #2d3748;
            font-size: 1.1rem;
            line-height: 1.6;
        `;
        messageDiv.textContent = '恭喜下单成功咯，请复制以下信息发送给最爱你的人：';

        // 创建可复制的菜品信息区域
        const orderDetailsDiv = document.createElement('div');
        orderDetailsDiv.style.cssText = `
            background: #f7fafc;
            border: 2px solid #e2e8f0;
            border-radius: 10px;
            padding: 20px;
            margin: 15px 0;
            font-family: 'Courier New', monospace;
            font-size: 1rem;
            line-height: 1.8;
            color: #2d3748;
            cursor: pointer;
            transition: all 0.3s ease;
            user-select: text;
            -webkit-user-select: text;
            -moz-user-select: text;
            -ms-user-select: text;
        `;
        orderDetailsDiv.textContent = orderDetails;

        // 添加点击复制功能
        orderDetailsDiv.addEventListener('click', () => {
            navigator.clipboard.writeText(orderDetails).then(() => {
                this.showNotification('菜品信息已复制到剪贴板！');
            }).catch(err => {
                console.error('复制失败:', err);
                this.showNotification('复制失败，请手动选择文本复制');
            });
        });

        // 添加悬停效果
        orderDetailsDiv.addEventListener('mouseenter', () => {
            orderDetailsDiv.style.background = '#edf2f7';
            orderDetailsDiv.style.borderColor = '#cbd5e0';
        });
        orderDetailsDiv.addEventListener('mouseleave', () => {
            orderDetailsDiv.style.background = '#f7fafc';
            orderDetailsDiv.style.borderColor = '#e2e8f0';
        });

        // 创建关闭按钮
        const closeButton = document.createElement('button');
        closeButton.style.cssText = `
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            padding: 12px 24px;
            border-radius: 8px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            width: 100%;
            margin-top: 15px;
        `;
        closeButton.textContent = '关闭';
        closeButton.addEventListener('click', () => {
            document.body.removeChild(modalOverlay);
        });

        // 添加悬停效果到关闭按钮
        closeButton.addEventListener('mouseenter', () => {
            closeButton.style.transform = 'translateY(-2px)';
            closeButton.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.3)';
        });
        closeButton.addEventListener('mouseleave', () => {
            closeButton.style.transform = 'translateY(0)';
            closeButton.style.boxShadow = 'none';
        });

        // 组装模态框
        modalContent.appendChild(messageDiv);
        modalContent.appendChild(orderDetailsDiv);
        modalContent.appendChild(closeButton);
        modalOverlay.appendChild(modalContent);

        // 添加点击背景关闭功能
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                document.body.removeChild(modalOverlay);
            }
        });

        // 添加淡入动画样式
        if (!document.querySelector('style[data-modal-animation]')) {
            const style = document.createElement('style');
            style.setAttribute('data-modal-animation', 'true');
            style.textContent = `
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(modalOverlay);
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #48bb78;
            color: white;
            padding: 12px 20px;
            border-radius: 5px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 2000);

        if (!document.querySelector('style[data-notification]')) {
            const style = document.createElement('style');
            style.setAttribute('data-notification', 'true');
            style.textContent = `
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOut {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
    }

    bindEvents() {
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('add-btn')) {
                const itemId = parseInt(e.target.dataset.id);
                this.addToCart(itemId);
            }
            
            if (e.target.classList.contains('increase')) {
                const itemId = parseInt(e.target.dataset.id);
                this.updateQuantity(itemId, 1);
            }
            
            if (e.target.classList.contains('decrease')) {
                const itemId = parseInt(e.target.dataset.id);
                this.updateQuantity(itemId, -1);
            }
            
            // 分类按钮点击事件
            if (e.target.classList.contains('category-btn')) {
                this.handleCategoryClick(e.target);
            }
            
            // 搜索按钮点击事件
            if (e.target.id === 'searchBtn') {
                this.handleSearch();
            }
        });
        
        // 高度调整手柄事件
        this.setupResizeHandle();
        
        // 搜索框回车事件
        document.getElementById('searchInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleSearch();
            }
        });
        
        // 搜索框输入事件（实时搜索）
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.searchQuery = e.target.value;
            this.renderMenu();
        });

        document.getElementById('placeOrder').addEventListener('click', () => {
            this.placeOrder();
        });

        document.getElementById('placeOrderCollapsed').addEventListener('click', () => {
            this.placeOrder();
        });

        document.getElementById('toggleCart').addEventListener('click', () => {
            this.toggleCart();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const notifications = document.querySelectorAll('div[style*="position: fixed"]');
                notifications.forEach(notification => {
                    document.body.removeChild(notification);
                });
            }
        });
    }

    toggleCart() {
        const cartSection = document.querySelector('.cart-section');
        const toggleBtn = document.getElementById('toggleCart');
        
        cartSection.classList.toggle('collapsed');
        toggleBtn.classList.toggle('rotated');
    }

    handleCategoryClick(clickedBtn) {
        // 移除所有按钮的active类
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        // 添加active类到点击的按钮
        clickedBtn.classList.add('active');
        
        // 更新当前分类
        this.currentCategory = clickedBtn.dataset.category;
        
        // 重新渲染菜单
        this.renderMenu();
    }

    handleSearch() {
        const searchInput = document.getElementById('searchInput');
        this.searchQuery = searchInput.value;
        this.renderMenu();
    }

    setupResizeHandle() {
        const resizeHandle = document.getElementById('resizeHandle');
        const cartSection = document.querySelector('.cart-section');
        const cartActions = document.querySelector('.cart-actions');
        
        if (!resizeHandle || !cartSection || !cartActions) return;

        let isResizing = false;
        let startY = 0;
        let startHeight = 0;

        // 开始调整大小（支持鼠标和触摸）
        const startResize = (clientY) => {
            isResizing = true;
            startY = clientY;
            startHeight = parseInt(document.defaultView.getComputedStyle(cartSection).height, 10);
            document.body.style.userSelect = 'none';
            
            // 确保去下单按钮始终可见
            cartActions.style.position = 'sticky';
            cartActions.style.bottom = '0';
            cartActions.style.background = 'white';
            cartActions.style.zIndex = '10';
        };

        // 调整大小过程中（支持鼠标和触摸）
        const handleResize = (clientY) => {
            if (!isResizing) return;
            
            const deltaY = startY - clientY;
            const newHeight = Math.max(100, Math.min(window.innerHeight - 100, startHeight + deltaY));
            
            cartSection.style.height = newHeight + 'px';
            
            // 确保去下单按钮始终在底部可见
            cartActions.style.position = 'sticky';
            cartActions.style.bottom = '0';
            cartActions.style.background = 'white';
            cartActions.style.zIndex = '10';
        };

        // 结束调整大小
        const stopResize = () => {
            if (!isResizing) return;
            
            isResizing = false;
            document.body.style.userSelect = '';
            
            // 保存高度到本地存储
            const savedHeight = parseInt(cartSection.style.height, 10);
            if (savedHeight && savedHeight > 100) {
                localStorage.setItem('cartHeight', savedHeight);
            }
        };

        // 鼠标事件（电脑端）
        resizeHandle.addEventListener('mousedown', (e) => {
            startResize(e.clientY);
            e.preventDefault();
        });

        document.addEventListener('mousemove', (e) => {
            handleResize(e.clientY);
        });

        document.addEventListener('mouseup', stopResize);

        // 触摸事件（移动端）
        resizeHandle.addEventListener('touchstart', (e) => {
            if (e.touches.length === 1) {
                startResize(e.touches[0].clientY);
                e.preventDefault();
            }
        });

        document.addEventListener('touchmove', (e) => {
            if (e.touches.length === 1) {
                handleResize(e.touches[0].clientY);
                e.preventDefault();
            }
        });

        document.addEventListener('touchend', stopResize);

        // 防止触摸时页面滚动
        resizeHandle.addEventListener('touchmove', (e) => {
            if (isResizing) {
                e.preventDefault();
            }
        });

        // 加载保存的高度
        const savedHeight = localStorage.getItem('cartHeight');
        if (savedHeight && parseInt(savedHeight, 10) > 100) {
            cartSection.style.height = savedHeight + 'px';
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new OrderApp();
});