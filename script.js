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
        this.loadCart();
        this.currentCategory = 'all';
        this.searchQuery = '';
        this.renderMenu();
        this.renderCart();
        this.bindEvents();
        return this;
    }

    loadCart() {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            this.cart = JSON.parse(savedCart);
        }
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.cart));
    }

    renderMenu() {
        const menuList = document.getElementById('menuList');
        if (!menuList) return; // 如果元素不存在，直接返回
        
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

        if (!cartItems) return;

        cartItems.innerHTML = '';

        if (this.cart.length === 0) {
            cartItems.innerHTML = '<div class="empty-cart">购物车为空，请选择菜品</div>';
            if (placeOrderBtn) placeOrderBtn.disabled = true;
            if (placeOrderCollapsedBtn) placeOrderCollapsedBtn.disabled = true;
            return;
        }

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

        if (placeOrderBtn) placeOrderBtn.disabled = false;
        if (placeOrderCollapsedBtn) placeOrderCollapsedBtn.disabled = false;

        // 更新组合页面的可用菜品（如果在组合页面）
        if (window.location.pathname.includes('combination.html')) {
            const combinationApp = window.combinationApp;
            if (combinationApp) {
                combinationApp.renderAvailableItems();
            }
        }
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

        this.saveCart();
        this.renderCart();
        this.showNotification(`${menuItem.name} 已添加到购物车`);
    }

    removeFromCart(itemId) {
        this.cart = this.cart.filter(item => item.id !== itemId);
        this.saveCart();
        this.renderCart();
        this.showNotification('菜品已从购物车移除');
    }

    updateQuantity(itemId, change) {
        const item = this.cart.find(item => item.id === itemId);
        if (!item) return;

        item.quantity += change;
        
        if (item.quantity <= 0) {
            this.removeFromCart(itemId);
            return;
        }

        this.saveCart();
        this.renderCart();
    }



    async placeOrder() {
        if (this.cart.length === 0) {
            this.showNotification('购物车为空，请先选择菜品');
            return;
        }

        let combinations = [];
        try {
            const response = await fetch('http://localhost:3000/api/combinations');
            if (response.ok) {
                combinations = await response.json();
            }
        } catch (error) {
            console.log('Error loading combinations:', error);
        }

        if (combinations.length > 0) {
            this.showCombinationSelectionModal(combinations);
        } else {
            this.processOrder();
        }
    }

    showCombinationSelectionModal(combinations) {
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

        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: white;
            padding: 30px;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            max-width: 600px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
        `;

        const titleDiv = document.createElement('div');
        titleDiv.style.cssText = `
            margin-bottom: 20px;
            color: #2d3748;
            font-size: 1.2rem;
            font-weight: 600;
            text-align: center;
        `;
        titleDiv.textContent = '选择组合方式';

        const descriptionDiv = document.createElement('div');
        descriptionDiv.style.cssText = `
            margin-bottom: 25px;
            color: #4a5568;
            font-size: 1rem;
            line-height: 1.6;
            text-align: center;
        `;
        descriptionDiv.textContent = '您已有保存的组合，请选择如何处理新添加的菜品：';

        const optionsContainer = document.createElement('div');
        optionsContainer.style.cssText = `
            display: flex;
            flex-direction: column;
            gap: 15px;
            margin-bottom: 20px;
        `;

        const createNewBtn = document.createElement('button');
        createNewBtn.style.cssText = `
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            padding: 15px 20px;
            border-radius: 10px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            text-align: left;
        `;
        createNewBtn.innerHTML = `
            <div style="font-size: 1.1rem; margin-bottom: 5px;">✨ 创建新组合</div>
            <div style="font-size: 0.9rem; opacity: 0.9;">将新菜品创建为一个新的组合</div>
        `;
        createNewBtn.addEventListener('click', () => {
            document.body.removeChild(modalOverlay);
            this.processOrder();
        });

        const addToExistingBtn = document.createElement('button');
        addToExistingBtn.style.cssText = `
            background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
            color: white;
            border: none;
            padding: 15px 20px;
            border-radius: 10px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            text-align: left;
        `;
        addToExistingBtn.innerHTML = `
            <div style="font-size: 1.1rem; margin-bottom: 5px;">➕ 添加到现有组合</div>
            <div style="font-size: 0.9rem; opacity: 0.9;">将新菜品添加到已有的组合中</div>
        `;
        addToExistingBtn.addEventListener('click', () => {
            document.body.removeChild(modalOverlay);
            this.showExistingCombinationsModal(combinations);
        });

        const cancelBtn = document.createElement('button');
        cancelBtn.style.cssText = `
            background: #e2e8f0;
            color: #4a5568;
            border: none;
            padding: 12px 20px;
            border-radius: 10px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
        `;
        cancelBtn.textContent = '取消';
        cancelBtn.addEventListener('click', () => {
            document.body.removeChild(modalOverlay);
        });

        optionsContainer.appendChild(createNewBtn);
        optionsContainer.appendChild(addToExistingBtn);

        modalContent.appendChild(titleDiv);
        modalContent.appendChild(descriptionDiv);
        modalContent.appendChild(optionsContainer);
        modalContent.appendChild(cancelBtn);
        modalOverlay.appendChild(modalContent);

        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                document.body.removeChild(modalOverlay);
            }
        });

        document.body.appendChild(modalOverlay);
    }

    showExistingCombinationsModal(combinations) {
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

        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: white;
            padding: 30px;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            max-width: 600px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
        `;

        const titleDiv = document.createElement('div');
        titleDiv.style.cssText = `
            margin-bottom: 20px;
            color: #2d3748;
            font-size: 1.2rem;
            font-weight: 600;
            text-align: center;
        `;
        titleDiv.textContent = '选择要添加的组合';

        const combinationsContainer = document.createElement('div');
        combinationsContainer.style.cssText = `
            display: flex;
            flex-direction: column;
            gap: 10px;
            margin-bottom: 20px;
        `;

        combinations.forEach((combo, index) => {
            const comboBtn = document.createElement('button');
            comboBtn.style.cssText = `
                background: #f7fafc;
                border: 2px solid #e2e8f0;
                padding: 15px 20px;
                border-radius: 10px;
                font-size: 1rem;
                cursor: pointer;
                transition: all 0.3s ease;
                text-align: left;
            `;
            comboBtn.innerHTML = `
                <div style="font-weight: 600; margin-bottom: 5px; color: #2d3748;">${combo.name}</div>
                <div style="font-size: 0.9rem; color: #718096;">${combo.items.map(item => item.name).join(' + ')}</div>
            `;
            comboBtn.addEventListener('mouseenter', () => {
                comboBtn.style.background = '#edf2f7';
                comboBtn.style.borderColor = '#667eea';
            });
            comboBtn.addEventListener('mouseleave', () => {
                comboBtn.style.background = '#f7fafc';
                comboBtn.style.borderColor = '#e2e8f0';
            });
            comboBtn.addEventListener('click', () => {
                this.addToCombination(index);
                document.body.removeChild(modalOverlay);
            });
            combinationsContainer.appendChild(comboBtn);
        });

        const cancelBtn = document.createElement('button');
        cancelBtn.style.cssText = `
            background: #e2e8f0;
            color: #4a5568;
            border: none;
            padding: 12px 20px;
            border-radius: 10px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            width: 100%;
        `;
        cancelBtn.textContent = '取消';
        cancelBtn.addEventListener('click', () => {
            document.body.removeChild(modalOverlay);
        });

        modalContent.appendChild(titleDiv);
        modalContent.appendChild(combinationsContainer);
        modalContent.appendChild(cancelBtn);
        modalOverlay.appendChild(modalContent);

        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                document.body.removeChild(modalOverlay);
            }
        });

        document.body.appendChild(modalOverlay);
    }

    async addToCombination(comboIndex) {
        try {
            const response = await fetch('http://localhost:3000/api/combinations');
            if (!response.ok) {
                alert('获取组合数据失败');
                return;
            }
            
            const combinations = await response.json();
            
            if (combinations[comboIndex]) {
                const newItems = this.cart.map(item => ({
                    id: item.id,
                    name: item.name,
                    image: item.image,
                    category: item.category
                }));

                const updatedCombination = {
                    ...combinations[comboIndex],
                    items: [...combinations[comboIndex].items, ...newItems]
                };

                const updateResponse = await fetch(`http://localhost:3000/api/combinations/${updatedCombination.id}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(updatedCombination)
                });

                if (updateResponse.ok) {
                    this.showNotification(`已成功添加到组合：${updatedCombination.name}`);
                    this.processOrder();
                } else {
                    alert('更新组合失败');
                }
            }
        } catch (error) {
            console.log('Error adding to combination:', error);
            alert('添加到组合失败，请检查服务器连接');
        }
    }

    async processOrder() {
        const orderDetails = this.cart.map(item => 
            `${item.name} × ${item.quantity}`
        ).join('\n');

        const message = `恭喜下单成功咯，请复制以下信息发送给最爱你的人：\n\n${orderDetails}`;
        
        this.showOrderSuccessModal(message, orderDetails);
        
        try {
            console.log('开始发送邮件...');
            console.log('订单详情:', orderDetails);
            const response = await fetch('http://localhost:3000/api/send-order-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ orderDetails })
            });
            
            console.log('API响应状态:', response.status);
            const result = await response.json();
            console.log('API响应结果:', result);
            
            if (response.ok) {
                this.showNotification('邮件已发送到 2013491816@qq.com');
            } else {
                console.log('邮件发送失败');
                alert('邮件发送失败: ' + (result.error || '未知错误'));
            }
        } catch (error) {
            console.log('Error sending email:', error);
            alert('邮件发送出错: ' + error.message);
        }
        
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
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.handleSearch();
                }
            });
            
            // 搜索框输入事件（实时搜索）
            searchInput.addEventListener('input', (e) => {
                this.searchQuery = e.target.value;
                this.renderMenu();
            });
        }

        const placeOrderBtn = document.getElementById('placeOrder');
        if (placeOrderBtn) {
            placeOrderBtn.addEventListener('click', () => {
                this.placeOrder();
            });
        }

        const placeOrderCollapsedBtn = document.getElementById('placeOrderCollapsed');
        if (placeOrderCollapsedBtn) {
            placeOrderCollapsedBtn.addEventListener('click', () => {
                this.placeOrder();
            });
        }

        const toggleCartBtn = document.getElementById('toggleCart');
        if (toggleCartBtn) {
            toggleCartBtn.addEventListener('click', () => {
                this.toggleCart();
            });
        }

        const goToCombinationBtn = document.getElementById('goToCombinationBtn');
        if (goToCombinationBtn) {
            goToCombinationBtn.addEventListener('click', () => {
                this.goToCombination();
            });
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const notifications = document.querySelectorAll('div[style*="position: fixed"]');
                notifications.forEach(notification => {
                    document.body.removeChild(notification);
                });
            }
        });
    }

    goToCombination() {
        window.location.href = 'combination.html';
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

class CombinationApp {
    constructor(orderApp) {
        this.orderApp = orderApp;
        this.selectedItems = [];
        this.combinations = [];
        this.stapleFoods = [];
        this.selectedMethod = null;
        this.connections = [];
        this.ws = null;
        this.init();
    }

    async init() {
        this.initWebSocket();
        await this.loadCombinations();
        this.renderAvailableItems();
        this.renderCombinations();
        this.renderStapleFoods();
        this.bindEvents();
    }

    initWebSocket() {
        try {
            this.ws = new WebSocket('ws://localhost:8080');
            
            this.ws.onopen = () => {
                console.log('WebSocket connected');
            };
            
            this.ws.onmessage = (event) => {
                const message = JSON.parse(event.data);
                if (message.type === 'combinations_update') {
                    this.combinations = message.data;
                    this.renderCombinations();
                }
            };
            
            this.ws.onerror = (error) => {
                console.log('WebSocket error:', error);
            };
            
            this.ws.onclose = () => {
                console.log('WebSocket disconnected');
                setTimeout(() => this.initWebSocket(), 3000);
            };
        } catch (error) {
            console.log('WebSocket initialization failed:', error);
        }
    }

    renderAvailableItems() {
        const availableItems = document.getElementById('availableItems');
        if (!availableItems) return;

        const cartItems = this.orderApp.cart.map(item => ({
            id: item.id,
            name: item.name,
            image: item.image,
            category: item.category
        }));

        const nonStapleItems = cartItems.filter(item => item.category !== '主食');

        availableItems.innerHTML = '';

        if (nonStapleItems.length === 0) {
            availableItems.innerHTML = '<div class="no-items">暂无可用菜品</div>';
            return;
        }

        nonStapleItems.forEach(item => {
            const itemCard = document.createElement('div');
            itemCard.className = 'item-card';
            itemCard.dataset.id = item.id;
            itemCard.innerHTML = `
                <div class="item-icon">${item.image}</div>
                <div class="item-name">${item.name}</div>
            `;
            availableItems.appendChild(itemCard);
        });

        this.renderStapleFoods();
    }

    async loadCombinations() {
        try {
            const response = await fetch('http://localhost:3000/api/combinations');
            if (response.ok) {
                this.combinations = await response.json();
            } else {
                console.log('Failed to load combinations from server');
            }
        } catch (error) {
            console.log('Error loading combinations:', error);
        }
        
        const savedStapleFoods = localStorage.getItem('stapleFoods');
        if (savedStapleFoods) {
            this.stapleFoods = JSON.parse(savedStapleFoods);
        }
    }

    renderCombinations() {
        const combinationsList = document.getElementById('combinationsList');
        if (!combinationsList) return;
        
        combinationsList.innerHTML = '';
        
        if (this.combinations.length === 0) {
            combinationsList.innerHTML = '<div class="no-items">暂无组合菜品</div>';
            return;
        }
        
        this.combinations.forEach((combo, index) => {
            const comboItem = document.createElement('div');
            comboItem.className = 'combination-item';
            comboItem.innerHTML = `
                <div>
                    <div class="combination-name">${combo.name}</div>
                    <div class="combination-details">${combo.items.map(item => item.name).join(' + ')}</div>
                </div>
                <button class="delete-btn" data-index="${index}">删除</button>
            `;
            combinationsList.appendChild(comboItem);
        });
    }

    renderStapleFoods() {
        const stapleFoodsContainer = document.getElementById('stapleFoods');
        if (!stapleFoodsContainer) return;
        
        const stapleItems = this.orderApp.cart.filter(item => item.category === '主食');
        
        if (stapleItems.length === 0) {
            stapleFoodsContainer.innerHTML = '';
            return;
        }
        
        stapleFoodsContainer.innerHTML = `
            <h4>主食</h4>
            <div class="staple-foods-list">
                ${stapleItems.map(item => `
                    <div class="staple-food-item">
                        <span class="food-name">${item.name}</span>
                        <span class="food-icon">${item.image}</span>
                    </div>
                `).join('')}
            </div>
        `;
    }

    bindEvents() {
        const availableItems = document.getElementById('availableItems');
        const backToMenu = document.getElementById('backToMenu');
        const selectedItems = document.getElementById('selectedItems');
        const combineBtn = document.getElementById('combineBtn');
        const clearBtn = document.getElementById('clearBtn');
        const methodBtns = document.querySelectorAll('.method-btn');
        const combinationsList = document.getElementById('combinationsList');

        if (backToMenu) {
            backToMenu.addEventListener('click', () => {
                this.backToMenu();
            });
        }

        if (availableItems) {
            availableItems.addEventListener('click', (e) => {
                const itemCard = e.target.closest('.item-card');
                if (itemCard) {
                    this.handleItemClick(itemCard);
                }
            });
        }

        if (selectedItems) {
            selectedItems.addEventListener('click', (e) => {
                const selectedItem = e.target.closest('.selected-item');
                if (selectedItem) {
                    this.handleSelectedItemClick(selectedItem);
                }
            });
        }

        if (combineBtn) {
            combineBtn.addEventListener('click', () => {
                this.combineItems();
            });
        }

        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                this.clearSelection();
            });
        }

        methodBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.selectMethod(btn);
            });
        });

        if (combinationsList) {
            combinationsList.addEventListener('click', (e) => {
                const deleteBtn = e.target.closest('.delete-btn');
                if (deleteBtn) {
                    const index = parseInt(deleteBtn.dataset.index);
                    this.deleteCombination(index);
                }
            });
        }
    }

    handleItemClick(itemCard) {
        const itemId = parseInt(itemCard.dataset.id);
        const item = this.orderApp.cart.find(i => i.id === itemId);
        
        if (!item) return;
        
        if (this.selectedItems.find(i => i.id === itemId)) {
            return;
        }
        
        this.selectedItems.push({
            id: item.id,
            name: item.name,
            image: item.image,
            category: item.category
        });
        this.renderSelectedItems();
        this.updateConnections();
        
        // 支持单个菜品组合，选择至少一个菜品就显示做法
        if (this.selectedItems.length >= 1) {
            this.showCookingMethods();
        }
    }

    handleSelectedItemClick(selectedItem) {
        const itemId = parseInt(selectedItem.dataset.id);
        this.selectedItems = this.selectedItems.filter(i => i.id !== itemId);
        this.renderSelectedItems();
        this.updateConnections();
        
        // 没有选中菜品时隐藏做法
        if (this.selectedItems.length < 1) {
            this.hideCookingMethods();
        }
    }

    renderSelectedItems() {
        const selectedItemsContainer = document.getElementById('selectedItems');
        if (!selectedItemsContainer) return;
        
        selectedItemsContainer.innerHTML = '';
        
        this.selectedItems.forEach(item => {
            const selectedItem = document.createElement('div');
            selectedItem.className = 'selected-item';
            selectedItem.dataset.id = item.id;
            selectedItem.innerHTML = `
                <div class="item-icon">${item.image}</div>
                <div class="item-name">${item.name}</div>
            `;
            selectedItemsContainer.appendChild(selectedItem);
        });
    }

    updateConnections() {
        const connectionLines = document.getElementById('connectionLines');
        if (!connectionLines) return;
        
        connectionLines.innerHTML = '';
        
        if (this.selectedItems.length < 2) return;
        
        const selectedElements = document.querySelectorAll('.selected-item');
        
        for (let i = 0; i < selectedElements.length - 1; i++) {
            const fromElement = selectedElements[i];
            const toElement = selectedElements[i + 1];
            
            const fromRect = fromElement.getBoundingClientRect();
            const toRect = toElement.getBoundingClientRect();
            const canvasRect = document.getElementById('combinationCanvas').getBoundingClientRect();
            
            const x1 = fromRect.right - canvasRect.left;
            const y1 = fromRect.top + fromRect.height / 2 - canvasRect.top;
            const x2 = toRect.left - canvasRect.left;
            const y2 = toRect.top + toRect.height / 2 - canvasRect.top;
            
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', x1);
            line.setAttribute('y1', y1);
            line.setAttribute('x2', x2);
            line.setAttribute('y2', y2);
            line.setAttribute('class', 'connection-line');
            connectionLines.appendChild(line);
        }
    }

    showCookingMethods() {
        const cookingMethods = document.getElementById('cookingMethods');
        if (cookingMethods) {
            cookingMethods.classList.add('show');
        }
    }

    hideCookingMethods() {
        const cookingMethods = document.getElementById('cookingMethods');
        if (cookingMethods) {
            cookingMethods.classList.remove('show');
        }
        this.selectedMethod = null;
        this.clearMethodSelection();
    }

    selectMethod(methodBtn) {
        this.clearMethodSelection();
        this.selectedMethod = methodBtn.dataset.method;
        methodBtn.classList.add('selected');
    }

    clearMethodSelection() {
        const methodBtns = document.querySelectorAll('.method-btn');
        methodBtns.forEach(btn => btn.classList.remove('selected'));
    }

    async combineItems() {
        if (this.selectedItems.length < 1) {
            alert('请至少选择一个菜品进行组合');
            return;
        }
        
        if (!this.selectedMethod) {
            alert('请选择做法');
            return;
        }
        
        const comboName = this.generateComboName();
        
        const combination = {
            name: comboName,
            items: [...this.selectedItems],
            method: this.selectedMethod
        };
        
        try {
            const response = await fetch('http://localhost:3000/api/combinations', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(combination)
            });
            
            if (response.ok) {
                this.orderApp.showNotification(`成功创建组合：${comboName}`);
            } else {
                alert('创建组合失败');
            }
        } catch (error) {
            console.log('Error creating combination:', error);
            alert('创建组合失败，请检查服务器连接');
        }
        
        this.clearSelection();
    }

    generateComboName() {
        const itemNames = this.selectedItems.map(item => item.name);
        return `${this.selectedMethod}${itemNames.join('')}`;
    }

    clearSelection() {
        this.selectedItems = [];
        this.selectedMethod = null;
        this.renderSelectedItems();
        this.updateConnections();
        this.hideCookingMethods();
        this.clearMethodSelection();
    }

    async deleteCombination(index) {
        if (confirm('确定要删除这个组合吗？')) {
            try {
                const combinationId = this.combinations[index].id;
                const response = await fetch(`http://localhost:3000/api/combinations/${combinationId}`, {
                    method: 'DELETE'
                });
                
                if (!response.ok) {
                    alert('删除组合失败');
                }
            } catch (error) {
                console.log('Error deleting combination:', error);
                alert('删除组合失败，请检查服务器连接');
            }
        }
    }

    backToMenu() {
        // 使用相对路径确保在不同服务器环境下都能正确跳转
        window.location.href = './index.html';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const orderApp = new OrderApp();
    
    const pathname = window.location.pathname;
    const isCombinationPage = pathname.includes('combination.html') || pathname.endsWith('combination');
    
    if (isCombinationPage) {
        window.combinationApp = new CombinationApp(orderApp);
    }
});