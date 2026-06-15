// Constants & Data
const DEFAULT_PRODUCTS = [
    { id: 1, name: '20L Premium Water Can', price: 30, image: '', originalPrice: 45 },
    { id: 2, name: '20L Normal Water Can', price: 25, image: '' },
    { id: 3, name: '10L Mineral Water Can', price: 20, image: '' },
    { id: 4, name: '5L Bottled Drinking Water', price: 15, image: '' },
    { id: 5, name: '1L Water Bottle (Case of 12)', price: 120, image: '' }
];

const TRANSLATIONS = {
    en: {
        app_title: "MR water supply",
        subtitle: "Premium Water Can Delivery",
        customer: "Customer",
        owner: "Owner",
        username: "Username",
        password: "Password",
        mobile_number: "Mobile Number",
        owner_key: "Owner Registration Key",
        login: "Login",
        register: "Register",
        no_account: "Don't have an account?",
        have_account: "Already have an account?",
        admin_badge: "Admin",
        available_products: "Available Products",
        customer_care: "Customer Care",
        need_help: "Need Help? Customer Care",
        your_cart: "Your Cart",
        delivery_address: "Delivery Address",
        cash_on_delivery: "Cash on Delivery",
        qr_payment: "QR Payment",
        scan_to_pay: "Scan to pay",
        click_to_pay: "Click to Pay",
        empty_cans_return: "I have empty cans to return",
        empty_cans_count: "Empty Cans Count:",
        total: "Total",
        checkout: "Checkout",
        order_history: "Order History",
        no_orders: "You have not placed any orders yet.",
        profile_details: "Profile Details",
        order_success_title: "Order Placed!",
        have_a_nice_day: "Thank you for your order. Have a nice day! 😊",
        shop: "Shop",
        cart: "Cart",
        history: "History",
        orders: "Orders",
        products: "Products",
        users: "Users",
        incoming_orders: "Incoming Orders",
        pending: "Pending",
        delivered: "Delivered",
        add_can: "Add Can",
        manage_products: "Manage Products",
        registered_users: "Registered Users",
        edit_product: "Edit Product",
        add_new_product: "Add New Product",
        product_name: "Product Name",
        price: "Price (₹)",
        original_price: "Original Price (₹) (Optional)",
        promo_price: "PRICE",
        promo_old_price: "OLD PRICE",
        image_url: "Image URL (Optional)",
        cancel: "Cancel",
        close: "Close",
        save: "Save",
        edit_user_account: "Edit User Account",
        new_password: "New Password",
        save_changes: "Save Changes",
        toast_fill_all: "Please fill all fields",
        toast_valid_mobile: "Please enter a valid 10-digit mobile number",
        toast_user_exists: "Username already exists",
        toast_reg_success: "Registration successful!",
        toast_invalid_key: "Invalid Owner Registration Key",
        toast_key_used: "This Registration Key has already been used",
        toast_owner_success: "Owner Account created successfully!",
        toast_invalid_creds: "Invalid credentials",
        toast_login_success: "Login successful!",
        toast_logout_success: "Logged out successfully",
        toast_added_to_cart: "Added to Cart",
        toast_enter_address: "Please enter a delivery address",
        toast_order_success: "Order placed successfully!",
        toast_order_delivered: "Order marked as delivered",
        toast_product_updated: "Product updated successfully!",
        toast_product_added: "Product added successfully!",
        toast_product_deleted: "Product deleted successfully",
        toast_password_empty: "Password cannot be empty",
        toast_mobile_empty: "Mobile number cannot be empty",
        toast_user_updated: "User details updated successfully!",
        empty_cans_badge: "Collect Empty Cans:",
        empty_cans_return_label: "Empty cans to return:",
        total_amount: "Total Amount",
        mark_delivered: "Mark Delivered",
        no_products: "No products cataloged.",
        no_users: "No registered users.",
        orders_placed: "Orders Placed:",
        total_spent: "Total Spent:",
        edit: "Edit",
        delete: "Delete",
        confirm_delete_product: "Are you sure you want to delete this product?",
        confirm_delete_user: "Are you sure you want to permanently delete user account \"{username}\"?",
        add_to_cart: "Add to Cart",
        notification_order_placed_title: "Order Placed Successfully!",
        notification_order_placed_body: "Order ID: {id}. Total Amount: ₹{total}.",
        notification_order_delivered_title: "Order Delivered!",
        notification_order_delivered_body: "Order {id} has been completed.",
        // Newly added keys
        cart_empty: "Your cart is empty",
        no_orders_system: "No orders in the system.",
        toast_user_deleted: "User account deleted successfully",
        cancelled: "Cancelled",
        confirm_cancel_order: "Are you sure you want to cancel this order?",
        toast_order_cancelled: "Order cancelled successfully",
        confirm_delete_order: "Are you sure you want to delete this order record?",
        toast_order_deleted: "Order deleted successfully",
        payment_label: "Payment",
        product_1_name: "20L Premium Water Can",
        product_2_name: "20L Normal Water Can",
        product_3_name: "10L Mineral Water Can",
        product_4_name: "5L Bottled Drinking Water",
        product_5_name: "1L Water Bottle (Case of 12)"
    },
    ta: {
        app_title: "எம் ஆர் வாட்டர் சப்ளை",
        subtitle: "பிரீமியம் வாட்டர் கேன் டெலிவரி",
        customer: "வாடிக்கையாளர்",
        owner: "உரிமையாளர்",
        username: "பயனர் பெயர்",
        password: "கடவுச்சொல்",
        mobile_number: "கைபேசி எண்",
        owner_key: "உரிமையாளர் பதிவு விசை",
        login: "உள்நுழை",
        register: "பதிவு செய்",
        no_account: "கணக்கு இல்லையா?",
        have_account: "ஏற்கனவே கணக்கு உள்ளதா?",
        admin_badge: "நிர்வாகி",
        available_products: "கிடைக்கும் தயாரிப்புகள்",
        customer_care: "வாடிக்கையாளர் சேவை",
        need_help: "உதவி தேவையா? வாடிக்கையாளர் சேவை",
        your_cart: "உங்கள் கூடை",
        delivery_address: "டெலிவரி முகவரி",
        cash_on_delivery: "டெலிவரி போது பணம் செலுத்துதல்",
        qr_payment: "க்யூஆர் கட்டணம்",
        scan_to_pay: "ஸ்கேன் செய்து செலுத்தவும்",
        click_to_pay: "செலுத்த கிளிக் செய்க",
        empty_cans_return: "திரும்ப வழங்க என்னிடம் காலிக் கேன்கள் உள்ளன",
        empty_cans_count: "காலிக் கேன்கள் எண்ணிக்கை:",
        total: "மொத்தம்",
        checkout: "செக் அவுட்",
        order_history: "ஆர்டர் வரலாறு",
        no_orders: "நீங்கள் இன்னும் எந்த ஆர்டரும் செய்யவில்லை.",
        profile_details: "சுயவிவர விவரங்கள்",
        order_success_title: "ஆர்டர் சமர்ப்பிக்கப்பட்டது!",
        have_a_nice_day: "உங்கள் ஆர்டருக்கு நன்றி. இனிய நாள் அமையட்டும்! 😊",
        shop: "கடை",
        cart: "கூடை",
        history: "வரலாறு",
        orders: "ஆர்டர்கள்",
        products: "தயாரிப்புகள்",
        users: "பயனர்கள்",
        incoming_orders: "வரும் ஆர்டர்கள்",
        pending: "நிலுவையில்",
        delivered: "வழங்கப்பட்டது",
        add_can: "கேன் சேர்",
        manage_products: "தயாரிப்புகளை நிர்வகி",
        registered_users: "பதிவுசெய்த பயனர்கள்",
        edit_product: "தயாரிப்பை திருத்து",
        add_new_product: "புதிய தயாரிப்பு சேர்",
        product_name: "தயாரிப்பு பெயர்",
        price: "விலை (₹)",
        original_price: "அசல் விலை (₹) (விருப்பத்தேர்வு)",
        promo_price: "விலை",
        promo_old_price: "பழைய விலை",
        image_url: "படம் URL (விருப்பத்தேர்வு)",
        cancel: "ரத்து செய்",
        close: "மூடு",
        save: "சேமி",
        edit_user_account: "பயனர் கணக்கைத் திருத்து",
        new_password: "புதிய கடவுச்சொல்",
        save_changes: "மாற்றங்களைச் சேமி",
        toast_fill_all: "அனைத்து துறைகளையும் நிரப்பவும்",
        toast_valid_mobile: "தயவுசெய்து சரியான 10-இலக்க கைபேசி எண்ணை உள்ளிடவும்",
        toast_user_exists: "பயனர் பெயர் ஏற்கனவே உள்ளது",
        toast_reg_success: "பதிவு வெற்றிகரமாக முடிந்தது!",
        toast_invalid_key: "தவறான உரிமையாளர் பதிவு விசை",
        toast_key_used: "இந்த பதிவு விசை ஏற்கனவே பயன்படுத்தப்பட்டுவிட்டது",
        toast_owner_success: "உரிமையாளர் கணக்கு வெற்றிகரமாக உருவாக்கப்பட்டது!",
        toast_invalid_creds: "தவறான நற்சான்றிதழ்கள்",
        toast_login_success: "வெற்றிகரமாக உள்நுழைந்துள்ளீர்கள்!",
        toast_logout_success: "வெற்றிகரமாக வெளியேறியுள்ளீர்கள்!",
        toast_added_to_cart: "கூடையில் சேர்க்கப்பட்டது",
        toast_enter_address: "டெலிவரி முகவரியை உள்ளிடவும்",
        toast_order_success: "ஆர்டர் வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது!",
        toast_order_delivered: "ஆர்டர் வழங்கப்பட்டதாக குறிக்கப்பட்டது",
        toast_product_updated: "தயாரிப்பு வெற்றிகரமாக புதுப்பிக்கப்பட்டது!",
        toast_product_added: "தயாரிப்பு வெற்றிகரமாக சேர்க்கப்பட்டது!",
        toast_product_deleted: "தயாரிப்பு வெற்றிகரமாக நீக்கப்பட்டது",
        toast_password_empty: "கடவுச்சொல் காலியாக இருக்கக்கூடாது",
        toast_mobile_empty: "கைபேசி எண் காலியாக இருக்கக்கூடாது",
        toast_user_updated: "பயனர் விவரங்கள் வெற்றிகரமாக புதுப்பிக்கப்பட்டன!",
        empty_cans_badge: "காலிக் கேன்களைச் சேகரிக்கவும்:",
        empty_cans_return_label: "திரும்ப வேண்டிய காலிக் கேன்கள்:",
        total_amount: "மொத்த தொகை",
        mark_delivered: "வழங்கப்பட்டதாக குறிக்கவும்",
        no_products: "தயாரிப்புகள் எதுவும் பட்டியலிடப்படவில்லை.",
        no_users: "பதிவுசெய்யப்பட்ட பயனர்கள் யாரும் இல்லை.",
        orders_placed: "ஆர்டர் எண்ணிக்கை:",
        total_spent: "மொத்த செலவு:",
        edit: "திருத்து",
        delete: "நீக்கு",
        confirm_delete_product: "இந்த தயாரிப்பை நீக்க விரும்புகிறீர்களா?",
        confirm_delete_user: "பயனர் கணக்கு \"{username}\"-ஐ நிரந்தரமாக நீக்க விரும்புகிறீர்களா?",
        add_to_cart: "கூடையில் சேர்",
        notification_order_placed_title: "ஆர்டர் வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது!",
        notification_order_placed_body: "ஆர்டர் ஐடி: {id}. மொத்த தொகை: ₹{total}.",
        notification_order_delivered_title: "ஆர்டர் வழங்கப்பட்டது!",
        notification_order_delivered_body: "ஆர்டர் {id} பூர்த்தி செய்யப்பட்டது.",
        // Newly added keys
        cart_empty: "உங்கள் கூடை காலியாக உள்ளது",
        no_orders_system: "அமைப்பில் ஆர்டர்கள் எதுவும் இல்லை.",
        toast_user_deleted: "பயனர் கணக்கு வெற்றிகரமாக நீக்கப்பட்டது",
        cancelled: "ரத்து செய்யப்பட்டது",
        confirm_cancel_order: "இந்த ஆர்டரை ரத்து செய்ய விரும்புகிறீர்களா?",
        toast_order_cancelled: "ஆர்டர் வெற்றிகரமாக ரத்து செய்யப்பட்டது",
        confirm_delete_order: "இந்த ஆர்டர் பதிவை நீக்க விரும்புகிறீர்களா?",
        toast_order_deleted: "ஆர்டர் வெற்றிகரமாக நீக்கப்பட்டது",
        payment_label: "கட்டணம்",
        product_1_name: "20லி பிரீமியம் தண்ணீர் கேன்",
        product_2_name: "20லி சாதாரண தண்ணீர் கேன்",
        product_3_name: "10லி மினரல் தண்ணீர் கேன்",
        product_4_name: "5லி பாட்டில் குடிநீர்",
        product_5_name: "1லி தண்ணீர் பாட்டில் (12 கொண்ட அட்டைப்பெட்டி)"
    }
};

// State
let state = {
    users: JSON.parse(localStorage.getItem('aquadrop_users')) || [],
    currentUser: JSON.parse(localStorage.getItem('aquadrop_current_user')) || null,
    orders: JSON.parse(localStorage.getItem('aquadrop_orders')) || [],
    products: JSON.parse(localStorage.getItem('aquadrop_products')) || DEFAULT_PRODUCTS,
    cart: [],
    lang: localStorage.getItem('aquadrop_lang') || 'en'
};

// DOM Elements
const views = {
    auth: document.getElementById('auth-view'),
    customer: document.getElementById('customer-view'),
    owner: document.getElementById('owner-view')
};

// SVG Product Icons Generation
function getProductSVG(type) {
    if (type === 'bottle') {
        return `<svg viewBox="0 0 100 100" class="product-img" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="bottle-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#00f2fe" />
                    <stop offset="100%" stop-color="#4facfe" />
                </linearGradient>
            </defs>
            <rect x="44" y="6" width="12" height="7" rx="1" fill="#2196f3" />
            <rect x="47" y="13" width="6" height="8" fill="#90caf9" opacity="0.8" />
            <path d="M35 32 C35 24, 65 24, 65 32 L65 86 C65 90, 60 92, 55 92 L45 92 C40 92, 35 90, 35 86 Z" fill="url(#bottle-grad)" />
            <line x1="38" y1="45" x2="62" y2="45" stroke="#ffffff" stroke-width="2.5" opacity="0.4" stroke-linecap="round" />
            <line x1="38" y1="56" x2="62" y2="56" stroke="#ffffff" stroke-width="2.5" opacity="0.4" stroke-linecap="round" />
            <line x1="38" y1="67" x2="62" y2="67" stroke="#ffffff" stroke-width="2.5" opacity="0.4" stroke-linecap="round" />
            <line x1="38" y1="78" x2="62" y2="78" stroke="#ffffff" stroke-width="2.5" opacity="0.4" stroke-linecap="round" />
        </svg>`;
    } else { // 'can'
        return `<svg viewBox="0 0 100 100" class="product-img" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="can-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#00f2fe" />
                    <stop offset="100%" stop-color="#2196f3" />
                </linearGradient>
            </defs>
            <rect x="42" y="5" width="16" height="8" rx="2" fill="#1e88e5" />
            <rect x="46" y="13" width="8" height="6" fill="#1565c0" />
            <path d="M54 28 C64 28, 64 42, 54 42" fill="none" stroke="#90caf9" stroke-width="4" stroke-linecap="round" />
            <path d="M30 35 C30 25, 70 25, 70 35 L70 85 C70 90, 65 92, 60 92 L40 92 C35 92, 30 90, 30 85 Z" fill="url(#can-grad)" />
            <line x1="33" y1="48" x2="67" y2="48" stroke="#ffffff" stroke-width="3" opacity="0.3" stroke-linecap="round" />
            <line x1="33" y1="60" x2="67" y2="60" stroke="#ffffff" stroke-width="3" opacity="0.3" stroke-linecap="round" />
            <line x1="33" y1="72" x2="67" y2="72" stroke="#ffffff" stroke-width="3" opacity="0.3" stroke-linecap="round" />
            <path d="M50 50 C47 54, 47 60, 50 63 C53 60, 53 54, 50 50 Z" fill="#ffffff" opacity="0.75" />
        </svg>`;
    }
}

window.getProductImageHTML = function(p) {
    if (!p.image || p.image.includes('flaticon.com') || p.image.trim() === '') {
        const type = p.name.toLowerCase().includes('bottle') ? 'bottle' : 'can';
        return getProductSVG(type);
    }
    return `<img src="${p.image}" alt="${p.name}" class="product-img" onerror="this.onerror=null; this.outerHTML=window.getProductImageHTML({name:'${p.name}', image:''});">`;
};

window.translateProductName = function(p) {
    const key = `product_${p.id}_name`;
    if (TRANSLATIONS[state.lang] && TRANSLATIONS[state.lang][key]) {
        return TRANSLATIONS[state.lang][key];
    }
    return p.name;
};

// Initialize App
function initApp() {
    setupAuthListeners();
    setupNavigationListeners();
    setupOwnerAdminListeners();
    setupProfileListeners();
    
    // Migration check to ensure new defaults are loaded
    const currentVersion = '2.1';
    const savedVersion = localStorage.getItem('aquadrop_version');
    if (savedVersion !== currentVersion) {
        state.products = DEFAULT_PRODUCTS;
        localStorage.setItem('aquadrop_version', currentVersion);
        saveState();
    }

    // Check for default owner
    if (!state.users.find(u => u.role === 'owner')) {
        state.users.push({ username: 'owner', password: '123', role: 'owner', ownerKey: 'DEFAULT' });
        saveState();
    }

    setLanguage(state.lang);
    checkAuthState();

    // Request notification permission
    if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission();
    }
}

window.setLanguage = function(lang) {
    state.lang = lang;
    localStorage.setItem('aquadrop_lang', lang);
    
    // Update active state of language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        if (btn.dataset.lang === lang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // Translate static elements with [data-i18n]
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
            el.textContent = TRANSLATIONS[lang][key];
        }
    });
    
    // Translate placeholders with [data-i18n-placeholder]
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.dataset.i18nPlaceholder;
        if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
            el.placeholder = TRANSLATIONS[lang][key];
        }
    });
    
    // Update the login/register text dynamically
    updateAuthUI();
    
    // Re-render UI elements to update dynamic strings
    if (state.currentUser) {
        updateWelcomeMessage();
        if (state.currentUser.role === 'customer') {
            renderProducts();
            updateCartUI();
            renderCustomerOrders();
        } else if (state.currentUser.role === 'owner') {
            renderOwnerDashboard();
            renderOwnerProducts();
            renderOwnerUsers();
        }
    }
};

// State Management
function saveState() {
    localStorage.setItem('aquadrop_users', JSON.stringify(state.users));
    localStorage.setItem('aquadrop_current_user', JSON.stringify(state.currentUser));
    localStorage.setItem('aquadrop_orders', JSON.stringify(state.orders));
    localStorage.setItem('aquadrop_products', JSON.stringify(state.products));
}

// Utility
function showToast(message) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-message').textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function triggerLocalNotification(title, body) {
    if ('Notification' in window && Notification.permission === 'granted') {
        try {
            new Notification(title, {
                body: body,
                icon: 'icon.jpg'
            });
        } catch (e) {
            console.error("Local Notification execution blocked: ", e);
        }
    }
}

function switchView(viewName) {
    Object.values(views).forEach(v => v.classList.remove('active'));
    views[viewName].classList.add('active');
}

// ---------------- Authentication ---------------- //

let authMode = 'login'; // 'login' or 'register'
let selectedRole = 'customer'; // 'customer' or 'owner'

function setupAuthListeners() {
    // Role selection
    document.querySelectorAll('.role-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            selectedRole = e.target.dataset.role;
            updateAuthUI();
        });
    });

    // Switch mode
    document.getElementById('switch-auth-mode').addEventListener('click', () => {
        authMode = authMode === 'login' ? 'register' : 'login';
        updateAuthUI();
    });

    // Submit Auth
    document.getElementById('login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const userVal = document.getElementById('username').value.trim();
        const passVal = document.getElementById('password').value.trim();

        if (!userVal || !passVal) return showToast(TRANSLATIONS[state.lang].toast_fill_all);

        if (authMode === 'register') {
            if (selectedRole === 'customer') {
                const mobileVal = document.getElementById('mobile').value.trim();
                const addressVal = document.getElementById('address').value.trim();
                if (!mobileVal || !addressVal) return showToast(TRANSLATIONS[state.lang].toast_fill_all);
                if (!/^\d{10}$/.test(mobileVal)) return showToast(TRANSLATIONS[state.lang].toast_valid_mobile);

                const exists = state.users.find(u => u.username === userVal);
                if (exists) return showToast(TRANSLATIONS[state.lang].toast_user_exists);
                
                const newUser = { username: userVal, mobile: mobileVal, address: addressVal, password: passVal, role: 'customer' };
                state.users.push(newUser);
                state.currentUser = newUser;
                showToast(TRANSLATIONS[state.lang].toast_reg_success);
            } else {
                // Owner Registration with special key
                const enteredKey = document.getElementById('owner-key').value.trim();
                if (!enteredKey) return showToast(TRANSLATIONS[state.lang].toast_fill_all);

                const OWNER_KEYS = [
                    'MRW-8930-OWN', 'MRW-1472-OWN', 'MRW-5028-OWN', 'MRW-6934-OWN', 'MRW-2819-OWN',
                    'MRW-4753-OWN', 'MRW-3048-OWN', 'MRW-9182-OWN', 'MRW-7625-OWN', 'MRW-5491-OWN'
                ];

                if (!OWNER_KEYS.includes(enteredKey)) {
                    return showToast(TRANSLATIONS[state.lang].toast_invalid_key);
                }

                // Check if key already used
                const isKeyUsed = state.users.some(u => u.role === 'owner' && u.ownerKey === enteredKey);
                if (isKeyUsed) {
                    return showToast(TRANSLATIONS[state.lang].toast_key_used);
                }

                const exists = state.users.find(u => u.username === userVal);
                if (exists) return showToast(TRANSLATIONS[state.lang].toast_user_exists);

                const newUser = { username: userVal, password: passVal, role: 'owner', ownerKey: enteredKey };
                state.users.push(newUser);
                state.currentUser = newUser;
                showToast(TRANSLATIONS[state.lang].toast_owner_success);
            }
        } else {
            const user = state.users.find(u => u.username === userVal && u.password === passVal && u.role === selectedRole);
            if (!user) return showToast(TRANSLATIONS[state.lang].toast_invalid_creds);
            
            state.currentUser = user;
            showToast(TRANSLATIONS[state.lang].toast_login_success);
        }
        
        saveState();
        checkAuthState();
    });

    // Logout
    document.querySelectorAll('.logout-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            state.currentUser = null;
            saveState();
            checkAuthState();
            showToast(TRANSLATIONS[state.lang].toast_logout_success);
        });
    });
}

function updateAuthUI() {
    const submitBtn = document.getElementById('auth-submit');
    const switchTxt = document.getElementById('switch-auth-mode');
    const mobileGroup = document.getElementById('mobile-group');
    const mobileInput = document.getElementById('mobile');
    const addressGroup = document.getElementById('address-group');
    const addressInput = document.getElementById('address');
    const ownerKeyGroup = document.getElementById('owner-key-group');
    const ownerKeyInput = document.getElementById('owner-key');
    
    if (authMode === 'login') {
        if (submitBtn) submitBtn.textContent = TRANSLATIONS[state.lang].login;
        if (switchTxt && switchTxt.parentElement) {
            switchTxt.parentElement.innerHTML = `${TRANSLATIONS[state.lang].no_account} <span id="switch-auth-mode">${TRANSLATIONS[state.lang].register}</span>`;
        }
        if (mobileGroup) mobileGroup.style.display = 'none';
        if (mobileInput) mobileInput.removeAttribute('required');
        if (addressGroup) addressGroup.style.display = 'none';
        if (addressInput) addressInput.removeAttribute('required');
        if (ownerKeyGroup) ownerKeyGroup.style.display = 'none';
        if (ownerKeyInput) ownerKeyInput.removeAttribute('required');
    } else {
        if (submitBtn) submitBtn.textContent = TRANSLATIONS[state.lang].register;
        if (switchTxt && switchTxt.parentElement) {
            switchTxt.parentElement.innerHTML = `${TRANSLATIONS[state.lang].have_account} <span id="switch-auth-mode">${TRANSLATIONS[state.lang].login}</span>`;
        }
        
        if (selectedRole === 'customer') {
            if (mobileGroup) mobileGroup.style.display = 'block';
            if (mobileInput) mobileInput.setAttribute('required', 'true');
            if (addressGroup) addressGroup.style.display = 'block';
            if (addressInput) addressInput.setAttribute('required', 'true');
            if (ownerKeyGroup) ownerKeyGroup.style.display = 'none';
            if (ownerKeyInput) ownerKeyInput.removeAttribute('required');
        } else {
            if (mobileGroup) mobileGroup.style.display = 'none';
            if (mobileInput) mobileInput.removeAttribute('required');
            if (addressGroup) addressGroup.style.display = 'none';
            if (addressInput) addressInput.removeAttribute('required');
            if (ownerKeyGroup) ownerKeyGroup.style.display = 'block';
            if (ownerKeyInput) ownerKeyInput.setAttribute('required', 'true');
        }
    }
    
    // Reattach listener to newly created span
    const newSwitchBtn = document.getElementById('switch-auth-mode');
    if (newSwitchBtn) {
        newSwitchBtn.addEventListener('click', () => {
            authMode = authMode === 'login' ? 'register' : 'login';
            updateAuthUI();
        });
    }
}

function updateWelcomeMessage() {
    if (!state.currentUser) return;
    
    if (state.currentUser.role === 'customer') {
        const welcomeEl = document.getElementById('welcome-message');
        if (welcomeEl) {
            const greeting = state.lang === 'ta' ? `வணக்கம், ${state.currentUser.username}!` : `Welcome, ${state.currentUser.username}!`;
            welcomeEl.innerHTML = `<span class="waving-hand">👋</span>${greeting}`;
        }
    } else if (state.currentUser.role === 'owner') {
        const ownerWelcomeEl = document.getElementById('owner-welcome-message');
        if (ownerWelcomeEl) {
            const greeting = state.lang === 'ta' ? `வணக்கம், ${state.currentUser.username}!` : `Welcome, ${state.currentUser.username}!`;
            ownerWelcomeEl.innerHTML = `<span class="waving-hand">👋</span>${greeting}`;
        }
    }
}

function checkAuthState() {
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
    const mobileInput = document.getElementById('mobile');
    if (mobileInput) mobileInput.value = '';
    const addressInput = document.getElementById('address');
    if (addressInput) addressInput.value = '';
    const ownerKeyInput = document.getElementById('owner-key');
    if (ownerKeyInput) ownerKeyInput.value = '';

    if (!state.currentUser) {
        switchView('auth');
    } else if (state.currentUser.role === 'customer') {
        updateWelcomeMessage();
        switchView('customer');
        
        // Pre-fill delivery address from customer profile
        const deliveryAddressInput = document.getElementById('delivery-address');
        if (deliveryAddressInput) {
            deliveryAddressInput.value = state.currentUser.address || '';
        }

        // Reset bottom navigation active state to Shop tab on login
        document.querySelectorAll('.bottom-nav .nav-btn').forEach(btn => btn.classList.remove('active'));
        const shopBtn = document.querySelector('.bottom-nav .nav-btn[data-target="shop"]');
        if (shopBtn) shopBtn.classList.add('active');
        document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
        const shopSection = document.getElementById('shop-section');
        if (shopSection) shopSection.classList.add('active');

        renderProducts();
        updateCartUI();
        renderCustomerOrders();
    } else if (state.currentUser.role === 'owner') {
        updateWelcomeMessage();
        switchView('owner');
        // Reset Owner bottom navigation state to Orders tab on login
        document.querySelectorAll('.bottom-nav .nav-btn').forEach(btn => btn.classList.remove('active'));
        const ordersBtn = document.querySelector('.bottom-nav .nav-btn[data-target="owner-orders"]');
        if (ordersBtn) ordersBtn.classList.add('active');
        document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
        const ordersSection = document.getElementById('owner-orders-section');
        if (ordersSection) ordersSection.classList.add('active');

        renderOwnerDashboard();
        renderOwnerProducts();
        renderOwnerUsers();
    }
}

// ---------------- Customer Flow ---------------- //

function setupNavigationListeners() {
    document.querySelectorAll('.nav-btn[data-target]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            let tBtn = e.target.closest('.nav-btn');
            // Update buttons
            document.querySelectorAll('.nav-btn[data-target]').forEach(b => b.classList.remove('active'));
            tBtn.classList.add('active');
            
            // Switch tabs
            const target = tBtn.dataset.target;
            document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
            document.getElementById(`${target}-section`).classList.add('active');
        });
    });

    document.getElementById('checkout-btn').addEventListener('click', handleCheckout);

    const closeSuccessBtn = document.getElementById('close-success-modal-btn');
    if (closeSuccessBtn) {
        closeSuccessBtn.addEventListener('click', closeSuccessModal);
    }

    document.querySelectorAll('input[name="payment_method"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            const qrDisplay = document.getElementById('qr-code-display');
            if(e.target.value === 'qr') {
                qrDisplay.style.display = 'block';
            } else {
                qrDisplay.style.display = 'none';
            }
        });
    });

    // Empty cans checkbox listener
    const emptyCansCheckbox = document.getElementById('has-empty-cans');
    const emptyCansQtyContainer = document.getElementById('empty-cans-qty-container');
    if (emptyCansCheckbox && emptyCansQtyContainer) {
        emptyCansCheckbox.addEventListener('change', (e) => {
            if (e.target.checked) {
                emptyCansQtyContainer.style.display = 'flex';
                document.getElementById('empty-cans-count').textContent = '1';
            } else {
                emptyCansQtyContainer.style.display = 'none';
            }
        });
    }

    // Empty cans count adjusters
    const emptyCansMinus = document.getElementById('empty-cans-minus');
    const emptyCansPlus = document.getElementById('empty-cans-plus');
    const emptyCansCount = document.getElementById('empty-cans-count');
    
    if (emptyCansMinus && emptyCansPlus && emptyCansCount) {
        emptyCansMinus.addEventListener('click', () => {
            let count = parseInt(emptyCansCount.textContent);
            if (count > 1) {
                emptyCansCount.textContent = count - 1;
            }
        });
        emptyCansPlus.addEventListener('click', () => {
            let count = parseInt(emptyCansCount.textContent);
            emptyCansCount.textContent = count + 1;
        });
    }
}

function renderProducts() {
    const list = document.getElementById('product-list');
    if (!list) return;
    list.innerHTML = '';
    state.products.forEach(p => {
        const div = document.createElement('div');
        div.className = 'product-card';
        
        let priceDisplay = '';
        if (p.originalPrice && p.originalPrice > p.price) {
            const labelPrice = TRANSLATIONS[state.lang].promo_price || 'PRICE';
            const labelOldPrice = TRANSLATIONS[state.lang].promo_old_price || 'OLD PRICE';
            priceDisplay = `
                <div class="promo-tag-container">
                    <div class="promo-tag-red">
                        <span class="promo-label-price">${labelPrice}</span>
                        <span class="promo-value-price">₹${p.price}</span>
                    </div>
                    <div class="promo-tag-yellow">
                        <span class="promo-label-old">${labelOldPrice}</span>
                        <span class="promo-value-old">₹${p.originalPrice}</span>
                    </div>
                </div>
            `;
        } else {
            priceDisplay = `<div class="product-price">₹${p.price}</div>`;
        }

        div.innerHTML = `
            ${window.getProductImageHTML(p)}
            <h4 class="product-title">${window.translateProductName(p)}</h4>
            ${priceDisplay}
            <button class="add-to-cart-btn" onclick="addToCart(${p.id})">${TRANSLATIONS[state.lang].add_to_cart}</button>
        `;
        list.appendChild(div);
    });
}

window.addToCart = function(id) {
    const product = state.products.find(p => p.id === id);
    const existing = state.cart.find(c => c.id === id);
    
    if (existing) {
        existing.qty++;
    } else {
        state.cart.push({ ...product, qty: 1 });
    }
    
    updateCartUI();
    showToast(TRANSLATIONS[state.lang].toast_added_to_cart);
};

window.updateQty = function(id, change) {
    const item = state.cart.find(c => c.id === id);
    if (!item) return;
    
    item.qty += change;
    if (item.qty <= 0) {
        state.cart = state.cart.filter(c => c.id !== id);
    }
    updateCartUI();
};

function updateCartUI() {
    const cartEl = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    cartEl.innerHTML = '';
    let total = 0;
    
    state.cart.forEach(item => {
        total += item.price * item.qty;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <div class="cart-item-info">
                <h4>${window.translateProductName(item)}</h4>
                <p>₹${item.price} x ${item.qty}</p>
            </div>
            <div class="cart-item-controls">
                <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
                <span>${item.qty}</span>
                <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
            </div>
        `;
        cartEl.appendChild(div);
    });
    
    // Update Cart icon badge in bottom navigation
    let totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const badgeEl = document.getElementById('cart-badge');
    if (badgeEl) {
        if (totalItems > 0) {
            badgeEl.textContent = totalItems;
            badgeEl.style.display = 'flex';
        } else {
            badgeEl.style.display = 'none';
        }
    }
    
    if (state.cart.length === 0) {
        cartEl.innerHTML = `<p style="color:var(--text-muted); text-align:center;">${TRANSLATIONS[state.lang].cart_empty}</p>`;
        checkoutBtn.disabled = true;
    } else {
        checkoutBtn.disabled = false;
    }
    
    totalEl.textContent = `₹${total}`;
    const qrAmount = document.getElementById('qr-amount');
    if (qrAmount) {
        qrAmount.textContent = `₹${total}`;
        const upiString = `upi://pay?pa=mganeshganesh996@okaxis&pn=MR%20water%20supply&am=${total}&tn=MR%20Water%20Supply%20Order`;
        const clickToPayBtn = document.getElementById('click-to-pay-btn');
        if (clickToPayBtn) {
            clickToPayBtn.href = upiString;
        }
        const qrImage = document.getElementById('upi-qr-image');
        if (qrImage) {
            qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=10&data=${encodeURIComponent(upiString)}`;
        }
    }
}

function handleCheckout() {
    if (state.cart.length === 0) return;
    
    const addressInput = document.getElementById('delivery-address').value.trim();
    if (!addressInput) return showToast("Please enter a delivery address");
    
    const paymentMethod = document.querySelector('input[name="payment_method"]:checked').value;
    
    // Retrieve empty cans details
    let emptyCansCount = 0;
    const hasEmptyCansCheck = document.getElementById('has-empty-cans');
    if (hasEmptyCansCheck && hasEmptyCansCheck.checked) {
        const cansCountEl = document.getElementById('empty-cans-count');
        if (cansCountEl) {
            emptyCansCount = parseInt(cansCountEl.textContent) || 0;
        }
    }
    
    const total = state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const newOrder = {
        id: 'ORD' + Math.floor(100000 + Math.random() * 900000),
        customer: state.currentUser.username,
        mobile: state.currentUser.mobile || 'N/A',
        address: addressInput,
        payment: paymentMethod,
        emptyCans: emptyCansCount,
        items: [...state.cart],
        total: total,
        status: 'pending',
        date: new Date().toISOString()
    };
    
    state.orders.push(newOrder);
    saveState();
    
    state.cart = [];
    document.getElementById('delivery-address').value = state.currentUser.address || '';
    
    // Reset empty cans indicator forms
    if (hasEmptyCansCheck) {
        hasEmptyCansCheck.checked = false;
        const emptyCansQtyContainer = document.getElementById('empty-cans-qty-container');
        if (emptyCansQtyContainer) emptyCansQtyContainer.style.display = 'none';
        const cansCountEl = document.getElementById('empty-cans-count');
        if (cansCountEl) cansCountEl.textContent = '1';
    }
    
    updateCartUI();
    renderCustomerOrders();
    openSuccessModal();

    // Trigger local notification
    const notifTitle = TRANSLATIONS[state.lang].notification_order_placed_title;
    const notifBody = TRANSLATIONS[state.lang].notification_order_placed_body
        .replace('{id}', newOrder.id)
        .replace('{total}', newOrder.total);
    triggerLocalNotification(notifTitle, notifBody);
    
    // Switch to history tab softly
    document.querySelector('.nav-btn[data-target="history"]').click();
}

function renderCustomerOrders() {
    const ordersList = document.getElementById('customer-orders');
    if (!ordersList) return;
    ordersList.innerHTML = '';
    
    const myOrders = state.orders.filter(o => o.customer === state.currentUser.username).sort((a,b) => new Date(b.date) - new Date(a.date));
    
    if (myOrders.length === 0) {
        ordersList.innerHTML = `<p style="color:var(--text-muted); text-align:center;">${TRANSLATIONS[state.lang].no_orders}</p>`;
        return;
    }
    
    myOrders.forEach(o => {
        const itemNames = o.items.map(i => `${i.qty}x ${window.translateProductName(i)}`).join(', ');
        const dateString = new Date(o.date).toLocaleDateString();
        const payType = o.payment === 'qr' ? TRANSLATIONS[state.lang].qr_payment : TRANSLATIONS[state.lang].cash_on_delivery;
        const statusTranslated = TRANSLATIONS[state.lang][o.status] ? TRANSLATIONS[state.lang][o.status].toUpperCase() : o.status.toUpperCase();
        
        const div = document.createElement('div');
        div.className = 'order-card';
        div.innerHTML = `
            <div class="order-header">
                <span class="order-id">#${o.id}</span>
                <span class="status-badge status-${o.status}">${statusTranslated}</span>
            </div>
            <div class="order-details">
                <div class="order-items">${itemNames}</div>
                <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 6px;">
                    <i class="fa-solid fa-calendar" style="margin-right: 4px;"></i> ${dateString}
                </div>
                <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 4px;">
                    <i class="fa-solid fa-location-dot" style="margin-right: 4px;"></i> ${o.address || 'N/A'}
                </div>
                <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 4px;">
                    <i class="fa-solid fa-credit-card" style="margin-right: 4px;"></i> ${payType}
                </div>
                ${o.emptyCans && o.emptyCans > 0 ? `
                <div style="font-size: 0.8rem; color: var(--primary); margin-top: 4px; font-weight: 600;">
                    <i class="fa-solid fa-recycle" style="margin-right: 4px;"></i> ${TRANSLATIONS[state.lang].empty_cans_return_label} ${o.emptyCans}
                </div>
                ` : ''}
            </div>
            <div class="order-info-row">
                <span style="font-size: 0.8rem; color: var(--text-muted);">${TRANSLATIONS[state.lang].total_amount}</span>
                <span class="order-total">₹${o.total}</span>
            </div>
            ${o.status === 'pending' ? `
            <div style="display: flex; justify-content: flex-end; margin-top: 8px;">
                <button class="btn-small btn-danger" onclick="cancelOrder('${o.id}')">${TRANSLATIONS[state.lang].cancel}</button>
            </div>
            ` : ''}
        `;
        ordersList.appendChild(div);
    });
}

window.cancelOrder = function(orderId) {
    if (confirm(TRANSLATIONS[state.lang].confirm_cancel_order)) {
        const order = state.orders.find(o => o.id === orderId);
        if (order && order.status === 'pending') {
            order.status = 'cancelled';
            saveState();
            renderCustomerOrders();
            showToast(TRANSLATIONS[state.lang].toast_order_cancelled);
        }
    }
};

// ---------------- Owner Flow ---------------- //

function renderOwnerDashboard() {
    const ordersList = document.getElementById('owner-orders');
    if (!ordersList) return;
    ordersList.innerHTML = '';
    
    const sortedOrders = [...state.orders].sort((a,b) => new Date(b.date) - new Date(a.date));
    
    let pendingCount = 0;
    let deliveredCount = 0;
    
    sortedOrders.forEach(o => {
        if (o.status === 'pending') pendingCount++;
        if (o.status === 'delivered') deliveredCount++;
        
        const itemNames = o.items.map(i => `${i.qty}x ${window.translateProductName(i)}`).join(', ');
        const dateString = new Date(o.date).toLocaleString();
        const payType = o.payment === 'qr' ? TRANSLATIONS[state.lang].qr_payment : TRANSLATIONS[state.lang].cash_on_delivery;
        const statusTranslated = TRANSLATIONS[state.lang][o.status] ? TRANSLATIONS[state.lang][o.status].toUpperCase() : o.status.toUpperCase();
        
        const div = document.createElement('div');
        div.className = 'order-card';
        div.innerHTML = `
            <div class="order-header">
                <span class="order-id">#${o.id} - ${o.customer}</span>
                <span class="status-badge status-${o.status}">${statusTranslated}</span>
            </div>
            <div class="order-details">
                <div class="order-items">${itemNames}</div>
                <div style="font-size: 0.85rem; color: var(--text-muted); margin-top: 6px;">
                    <i class="fa-solid fa-calendar" style="margin-right: 4px;"></i> ${dateString}
                </div>
                <div style="font-size: 0.85rem; color: var(--text-muted); margin-top: 4px;">
                    <i class="fa-solid fa-phone" style="margin-right: 4px;"></i> ${o.mobile || 'N/A'}
                </div>
                <div style="font-size: 0.85rem; color: var(--primary); margin-top: 4px;">
                    <i class="fa-solid fa-location-dot" style="margin-right: 4px;"></i> ${o.address || 'N/A'}
                </div>
                <div style="font-size: 0.85rem; color: var(--text-muted); margin-top: 4px;">
                    <i class="fa-solid fa-credit-card" style="margin-right: 4px;"></i> ${TRANSLATIONS[state.lang].payment_label}: ${payType}
                </div>
                ${o.emptyCans && o.emptyCans > 0 ? `
                <div style="font-size: 0.85rem; color: #ffb300; margin-top: 6px; font-weight: 700; display: inline-flex; align-items: center; gap: 6px; background: rgba(255, 179, 0, 0.1); padding: 4px 10px; border-radius: 8px; border: 1px solid rgba(255, 179, 0, 0.2);">
                    <i class="fa-solid fa-recycle"></i> ${TRANSLATIONS[state.lang].empty_cans_badge} ${o.emptyCans}
                </div>
                ` : ''}
            </div>
            <div class="order-info-row">
                <div>
                    <span style="font-size: 0.8rem; color: var(--text-muted); display: block;">${TRANSLATIONS[state.lang].total_amount}</span>
                    <span class="order-total">₹${o.total}</span>
                </div>
                <div class="order-actions">
                    ${o.status === 'pending' ? `
                        <button class="btn-small btn-danger" style="margin-right: 8px;" onclick="ownerCancelOrder('${o.id}')">${TRANSLATIONS[state.lang].cancel}</button>
                        <button class="btn-small" onclick="markDelivered('${o.id}')">${TRANSLATIONS[state.lang].mark_delivered}</button>
                    ` : `
                        <button class="btn-small btn-danger" onclick="deleteOrder('${o.id}')">${TRANSLATIONS[state.lang].delete}</button>
                    `}
                </div>
            </div>
        `;
        ordersList.appendChild(div);
    });
    
    document.getElementById('stat-pending').textContent = pendingCount;
    document.getElementById('stat-delivered').textContent = deliveredCount;
    
    if (sortedOrders.length === 0) {
        const noOrdersSystemMsg = TRANSLATIONS[state.lang].no_orders_system;
        ordersList.innerHTML = `<p style="color:var(--text-muted); text-align:center;">${noOrdersSystemMsg}</p>`;
    }
}

window.ownerCancelOrder = function(orderId) {
    if (confirm(TRANSLATIONS[state.lang].confirm_cancel_order)) {
        const order = state.orders.find(o => o.id === orderId);
        if (order) {
            order.status = 'cancelled';
            saveState();
            renderOwnerDashboard();
            showToast(TRANSLATIONS[state.lang].toast_order_cancelled);
        }
    }
};

window.deleteOrder = function(orderId) {
    if (confirm(TRANSLATIONS[state.lang].confirm_delete_order)) {
        state.orders = state.orders.filter(o => o.id !== orderId);
        saveState();
        renderOwnerDashboard();
        showToast(TRANSLATIONS[state.lang].toast_order_deleted);
    }
};

window.markDelivered = function(orderId) {
    const order = state.orders.find(o => o.id === orderId);
    if (order) {
        order.status = 'delivered';
        saveState();
        renderOwnerDashboard();
        renderOwnerUsers();
        showToast(TRANSLATIONS[state.lang].toast_order_delivered);

        // Trigger local notification
        const notifTitle = TRANSLATIONS[state.lang].notification_order_delivered_title;
        const notifBody = TRANSLATIONS[state.lang].notification_order_delivered_body
            .replace('{id}', orderId);
        triggerLocalNotification(notifTitle, notifBody);
    }
};

function renderOwnerProducts() {
    const list = document.getElementById('owner-products-list');
    if (!list) return;
    list.innerHTML = '';
    
    if (state.products.length === 0) {
        const noProductsMsg = TRANSLATIONS[state.lang].no_products;
        list.innerHTML = `<p style="color:var(--text-muted); text-align:center; padding: 20px 0;">${noProductsMsg}</p>`;
        return;
    }
    
    state.products.forEach(p => {
        const div = document.createElement('div');
        div.className = 'owner-product-card';
        
        let priceHTML = `<p class="owner-product-price">₹${p.price}</p>`;
        if (p.originalPrice && p.originalPrice > p.price) {
            priceHTML = `
                <p class="owner-product-price">
                    ₹${p.price} 
                    <span style="text-decoration: line-through; color: var(--text-muted); font-size: 0.8rem; margin-left: 6px;">₹${p.originalPrice}</span>
                </p>`;
        }

        div.innerHTML = `
            ${window.getProductImageHTML(p)}
            <div class="owner-product-info">
                <h4 class="owner-product-name">${window.translateProductName(p)}</h4>
                ${priceHTML}
            </div>
            <div style="display: flex; gap: 8px;">
                <button class="btn-small" onclick="openEditProductModal(${p.id})"><i class="fa-solid fa-pen"></i></button>
                <button class="btn-small btn-danger" onclick="deleteProduct(${p.id})"><i class="fa-solid fa-trash"></i></button>
            </div>
        `;
        list.appendChild(div);
    });
}

window.openEditProductModal = function(id) {
    const product = state.products.find(p => p.id === id);
    if (!product) return;
    
    document.getElementById('modal-title').textContent = TRANSLATIONS[state.lang].edit_product;
    document.getElementById('edit-product-id').value = product.id;
    document.getElementById('edit-product-name').value = product.name;
    document.getElementById('edit-product-price').value = product.price;
    document.getElementById('edit-product-original-price').value = product.originalPrice || '';
    document.getElementById('edit-product-image').value = product.image === 'https://cdn-icons-png.flaticon.com/512/3105/3105807.png' ? '' : product.image;
    
    document.getElementById('product-modal').classList.add('show');
};

window.openAddProductModal = function() {
    document.getElementById('modal-title').textContent = TRANSLATIONS[state.lang].add_new_product;
    document.getElementById('edit-product-id').value = '';
    document.getElementById('edit-product-name').value = '';
    document.getElementById('edit-product-price').value = '';
    document.getElementById('edit-product-original-price').value = '';
    document.getElementById('edit-product-image').value = '';
    
    document.getElementById('product-modal').classList.add('show');
};

window.closeProductModal = function() {
    document.getElementById('product-modal').classList.remove('show');
};

function handleProductSubmit(e) {
    e.preventDefault();
    
    const idVal = document.getElementById('edit-product-id').value;
    const nameVal = document.getElementById('edit-product-name').value.trim();
    const priceVal = document.getElementById('edit-product-price').value;
    const originalPriceVal = document.getElementById('edit-product-original-price').value;
    const imageVal = document.getElementById('edit-product-image').value.trim();
    
    if (!nameVal || !priceVal) return showToast(TRANSLATIONS[state.lang].toast_fill_all);
    
    const imgUrl = imageVal || 'https://cdn-icons-png.flaticon.com/512/3105/3105807.png';
    const price = parseFloat(priceVal);
    const originalPrice = originalPriceVal ? parseFloat(originalPriceVal) : null;
    
    if (idVal) {
        // Edit existing product
        const product = state.products.find(p => p.id === parseInt(idVal));
        if (product) {
            product.name = nameVal;
            product.price = price;
            product.originalPrice = originalPrice;
            product.image = imgUrl;
            showToast(TRANSLATIONS[state.lang].toast_product_updated);
        }
    } else {
        // Add new product
        const newProduct = {
            id: Date.now(),
            name: nameVal,
            price: price,
            originalPrice: originalPrice,
            image: imgUrl
        };
        state.products.push(newProduct);
        showToast(TRANSLATIONS[state.lang].toast_product_added);
    }
    
    saveState();
    closeProductModal();
    renderOwnerProducts();
    renderProducts();
}

window.deleteProduct = function(id) {
    if (confirm(TRANSLATIONS[state.lang].confirm_delete_product)) {
        state.products = state.products.filter(p => p.id !== id);
        saveState();
        renderOwnerProducts();
        renderProducts();
        showToast(TRANSLATIONS[state.lang].toast_product_deleted);
    }
};

function setupOwnerAdminListeners() {
    // Product catalog listeners
    const addBtn = document.getElementById('add-product-btn');
    if (addBtn) addBtn.addEventListener('click', openAddProductModal);
    
    const closeBtn = document.getElementById('close-modal-btn');
    if (closeBtn) closeBtn.addEventListener('click', closeProductModal);
    
    const form = document.getElementById('product-form');
    if (form) form.addEventListener('submit', handleProductSubmit);

    // User management listeners
    const closeUserBtn = document.getElementById('close-user-modal-btn');
    if (closeUserBtn) closeUserBtn.addEventListener('click', closeUserModal);
    
    const userForm = document.getElementById('user-edit-form');
    if (userForm) userForm.addEventListener('submit', handleUserEditSubmit);
}

function setupProfileListeners() {
    const profileLogo = document.getElementById('customer-logo-profile');
    if (profileLogo) {
        profileLogo.addEventListener('click', openProfileModal);
    }
    
    const closeProfileBtn = document.getElementById('close-profile-modal-btn');
    if (closeProfileBtn) {
        closeProfileBtn.addEventListener('click', closeProfileModal);
    }
    
    const profileForm = document.getElementById('profile-form');
    if (profileForm) {
        profileForm.addEventListener('submit', handleProfileSubmit);
    }

    const ownerProfileBtn = document.getElementById('owner-profile-btn');
    if (ownerProfileBtn) {
        ownerProfileBtn.addEventListener('click', openOwnerProfileModal);
    }
    
    const closeOwnerProfileBtn = document.getElementById('close-owner-profile-modal-btn');
    if (closeOwnerProfileBtn) {
        closeOwnerProfileBtn.addEventListener('click', closeOwnerProfileModal);
    }
    
    const ownerProfileForm = document.getElementById('owner-profile-form');
    if (ownerProfileForm) {
        ownerProfileForm.addEventListener('submit', handleOwnerProfileSubmit);
    }
}

window.openProfileModal = function() {
    if (!state.currentUser) return;
    
    document.getElementById('profile-username').value = state.currentUser.username;
    document.getElementById('profile-mobile').value = state.currentUser.mobile || '';
    document.getElementById('profile-address').value = state.currentUser.address || '';
    document.getElementById('profile-password').value = state.currentUser.password || '';
    
    document.getElementById('profile-modal').classList.add('show');
};

window.closeProfileModal = function() {
    document.getElementById('profile-modal').classList.remove('show');
};

function handleProfileSubmit(e) {
    e.preventDefault();
    if (!state.currentUser) return;
    
    const mobileVal = document.getElementById('profile-mobile').value.trim();
    const addressVal = document.getElementById('profile-address').value.trim();
    const passwordVal = document.getElementById('profile-password').value.trim();
    
    if (!mobileVal || !addressVal || !passwordVal) {
        return showToast(TRANSLATIONS[state.lang].toast_fill_all);
    }
    if (!/^\d{10}$/.test(mobileVal)) {
        return showToast(TRANSLATIONS[state.lang].toast_valid_mobile);
    }
    
    // Update current user
    state.currentUser.mobile = mobileVal;
    state.currentUser.address = addressVal;
    state.currentUser.password = passwordVal;
    
    // Update user in users list
    const userIdx = state.users.findIndex(u => u.username === state.currentUser.username);
    if (userIdx !== -1) {
        state.users[userIdx].mobile = mobileVal;
        state.users[userIdx].address = addressVal;
        state.users[userIdx].password = passwordVal;
    }
    
    saveState();
    closeProfileModal();
    showToast(TRANSLATIONS[state.lang].toast_user_updated);
    
    // Update checkout delivery address field if open
    const deliveryAddressInput = document.getElementById('delivery-address');
    if (deliveryAddressInput) {
        deliveryAddressInput.value = addressVal;
    }
}

window.openOwnerProfileModal = function() {
    if (!state.currentUser) return;
    
    document.getElementById('owner-profile-username').value = state.currentUser.username;
    document.getElementById('owner-profile-key').value = state.currentUser.ownerKey || 'N/A';
    document.getElementById('owner-profile-password').value = state.currentUser.password || '';
    
    document.getElementById('owner-profile-modal').classList.add('show');
};

window.closeOwnerProfileModal = function() {
    document.getElementById('owner-profile-modal').classList.remove('show');
};

function handleOwnerProfileSubmit(e) {
    e.preventDefault();
    if (!state.currentUser) return;
    
    const passwordVal = document.getElementById('owner-profile-password').value.trim();
    if (!passwordVal) {
        return showToast(TRANSLATIONS[state.lang].toast_password_empty);
    }
    
    // Update current user
    state.currentUser.password = passwordVal;
    
    // Update user in users list
    const userIdx = state.users.findIndex(u => u.username === state.currentUser.username);
    if (userIdx !== -1) {
        state.users[userIdx].password = passwordVal;
    }
    
    saveState();
    closeOwnerProfileModal();
    showToast(TRANSLATIONS[state.lang].toast_user_updated);
}

function renderOwnerUsers() {
    const list = document.getElementById('owner-users-list');
    if (!list) return;
    list.innerHTML = '';
    
    const allUsers = state.users;
    
    if (allUsers.length === 0) {
        const noUsersMsg = TRANSLATIONS[state.lang].no_users;
        list.innerHTML = `<p style="color:var(--text-muted); text-align:center; padding: 20px 0;">${noUsersMsg}</p>`;
        return;
    }
    
    allUsers.forEach(u => {
        let orderCount = 0;
        let totalSpent = 0;
        
        if (u.role === 'customer') {
            const userOrders = state.orders.filter(o => o.customer === u.username);
            orderCount = userOrders.length;
            totalSpent = userOrders.reduce((sum, o) => sum + o.total, 0);
        }
        
        const roleText = TRANSLATIONS[state.lang][u.role] ? TRANSLATIONS[state.lang][u.role].toUpperCase() : u.role.toUpperCase();
        
        const div = document.createElement('div');
        div.className = 'owner-user-card';
        div.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                <span style="font-weight: 800; font-size: 1rem; color: var(--text-main);"><i class="fa-solid fa-user" style="color: var(--primary); margin-right: 6px;"></i>${u.username}</span>
                <span class="status-badge" style="background: ${u.role === 'owner' ? 'rgba(0, 242, 254, 0.15)' : 'rgba(255, 255, 255, 0.05)'}; color: ${u.role === 'owner' ? 'var(--primary)' : 'var(--text-muted)'};">${roleText}</span>
            </div>
            <div style="font-size: 0.85rem; color: var(--text-muted); display: flex; flex-direction: column; gap: 4px; margin-top: 5px;">
                ${u.role === 'customer' ? `<div><i class="fa-solid fa-phone" style="margin-right: 6px; width: 14px;"></i> ${u.mobile || 'N/A'}</div>` : ''}
                ${u.role === 'customer' ? `<div><i class="fa-solid fa-location-dot" style="margin-right: 6px; width: 14px;"></i> ${u.address || 'N/A'}</div>` : ''}
                ${u.role === 'owner' ? `<div><i class="fa-solid fa-key" style="margin-right: 6px; width: 14px;"></i> Key: ${u.ownerKey || 'N/A'}</div>` : ''}
                ${u.role === 'customer' ? `
                    <div style="margin-top: 8px; padding-top: 8px; border-top: 1px solid rgba(255,255,255,0.06); display: flex; justify-content: space-between; width: 100%;">
                        <span>${TRANSLATIONS[state.lang].orders_placed} <strong style="color:var(--text-main)">${orderCount}</strong></span>
                        <span>${TRANSLATIONS[state.lang].total_spent} <strong style="color: var(--primary)">₹${totalSpent}</strong></span>
                    </div>
                ` : ''}
            </div>
            
            <!-- Admin Permission Controls -->
            ${state.currentUser.username !== u.username ? `
                <div style="display: flex; gap: 8px; justify-content: flex-end; margin-top: 10px; padding-top: 8px; border-top: 1px solid rgba(255, 255, 255, 0.06);">
                    <button class="btn-small" onclick="openEditUserModal('${u.username}')"><i class="fa-solid fa-user-gear"></i> ${TRANSLATIONS[state.lang].edit}</button>
                    <button class="btn-small btn-danger" onclick="deleteUser('${u.username}')"><i class="fa-solid fa-user-minus"></i> ${TRANSLATIONS[state.lang].delete}</button>
                </div>
            ` : ''}
        `;
        list.appendChild(div);
    });
}

window.openEditUserModal = function(username) {
    const user = state.users.find(u => u.username === username);
    if (!user) return;
    
    document.getElementById('edit-user-username').value = user.username;
    document.getElementById('edit-user-display-name').value = user.username;
    document.getElementById('edit-user-password').value = user.password;
    
    const mobileGroup = document.getElementById('edit-user-mobile-group');
    const mobileInput = document.getElementById('edit-user-mobile');
    const editAddressGroup = document.getElementById('edit-user-address-group');
    const editAddressInput = document.getElementById('edit-user-address');
    
    if (user.role === 'customer') {
        if (mobileGroup) mobileGroup.style.display = 'block';
        if (mobileInput) {
            mobileInput.value = user.mobile || '';
            mobileInput.setAttribute('required', 'true');
        }
        if (editAddressGroup) editAddressGroup.style.display = 'block';
        if (editAddressInput) {
            editAddressInput.value = user.address || '';
            editAddressInput.setAttribute('required', 'true');
        }
    } else {
        if (mobileGroup) mobileGroup.style.display = 'none';
        if (mobileInput) {
            mobileInput.removeAttribute('required');
            mobileInput.value = '';
        }
        if (editAddressGroup) editAddressGroup.style.display = 'none';
        if (editAddressInput) {
            editAddressInput.removeAttribute('required');
            editAddressInput.value = '';
        }
    }
    
    document.getElementById('user-modal').classList.add('show');
};

window.closeUserModal = function() {
    document.getElementById('user-modal').classList.remove('show');
};

function handleUserEditSubmit(e) {
    e.preventDefault();
    
    const username = document.getElementById('edit-user-username').value;
    const passwordVal = document.getElementById('edit-user-password').value.trim();
    
    if (!passwordVal) return showToast(TRANSLATIONS[state.lang].toast_password_empty);
    
    const user = state.users.find(u => u.username === username);
    if (user) {
        if (user.role === 'customer') {
            const mobileVal = document.getElementById('edit-user-mobile').value.trim();
            if (!mobileVal) return showToast(TRANSLATIONS[state.lang].toast_mobile_empty);
            if (!/^\d{10}$/.test(mobileVal)) return showToast(TRANSLATIONS[state.lang].toast_valid_mobile);
            
            const addressVal = document.getElementById('edit-user-address').value.trim();
            if (!addressVal) return showToast(TRANSLATIONS[state.lang].toast_fill_all);
            
            user.mobile = mobileVal;
            user.address = addressVal;
        }
        user.password = passwordVal;
        showToast(TRANSLATIONS[state.lang].toast_user_updated);
    }
    
    saveState();
    closeUserModal();
    renderOwnerUsers();
}

window.deleteUser = function(username) {
    if (confirm(TRANSLATIONS[state.lang].confirm_delete_user.replace('{username}', username))) {
        state.users = state.users.filter(u => u.username !== username);
        saveState();
        renderOwnerUsers();
        
        showToast(TRANSLATIONS[state.lang].toast_user_deleted);
    }
};

window.openSuccessModal = function() {
    const titleEl = document.getElementById('success-modal-title');
    const msgEl = document.getElementById('success-modal-message');
    if (titleEl && msgEl) {
        titleEl.textContent = TRANSLATIONS[state.lang].order_success_title || "Order Placed!";
        msgEl.textContent = TRANSLATIONS[state.lang].have_a_nice_day || "Thank you for your order. Have a nice day! 😊";
    }
    document.getElementById('success-modal').classList.add('show');
};

window.closeSuccessModal = function() {
    document.getElementById('success-modal').classList.remove('show');
};

// Start the app
document.addEventListener('DOMContentLoaded', initApp);
