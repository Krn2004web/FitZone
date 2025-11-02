// Toggle between login and register forms
function showRegister() {
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('registerForm').classList.remove('hidden');
}

function showLogin() {
    document.getElementById('registerForm').classList.add('hidden');
    document.getElementById('loginForm').classList.remove('hidden');
}

// Validate email or mobile number
function validateEmailOrMobile(value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const mobileRegex = /^[0-9]{10}$/;
    return emailRegex.test(value) || mobileRegex.test(value);
}

// Handle Registration
function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    
    // Clear previous errors
    document.getElementById('registerEmailError').style.display = 'none';
    document.getElementById('registerPasswordError').style.display = 'none';
    
    let hasError = false;
    
    // Validate email/mobile
    if (!validateEmailOrMobile(email)) {
        document.getElementById('registerEmailError').textContent = 'Please enter a valid email or 10-digit mobile number';
        document.getElementById('registerEmailError').style.display = 'block';
        hasError = true;
    }
    
    // Validate password
    if (password.length < 6) {
        document.getElementById('registerPasswordError').textContent = 'Password must be at least 6 characters';
        document.getElementById('registerPasswordError').style.display = 'block';
        hasError = true;
    }
    
    if (!hasError) {
        // Store user data (in real app, send to backend)
        const userData = { name, email, password };
        
        // Show success message
        document.getElementById('registerSuccess').textContent = 'Registration successful! Please login.';
        document.getElementById('registerSuccess').style.display = 'block';
        
        // Clear form
        document.getElementById('registerName').value = '';
        document.getElementById('registerEmail').value = '';
        document.getElementById('registerPassword').value = '';
        
        // Switch to login after 2 seconds
        setTimeout(() => {
            showLogin();
            document.getElementById('registerSuccess').style.display = 'none';
        }, 2000);
    }
}

// Handle Login
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Clear previous errors
    document.getElementById('loginEmailError').style.display = 'none';
    document.getElementById('loginPasswordError').style.display = 'none';
    
    let hasError = false;
    
    // Validate email/mobile
    if (!validateEmailOrMobile(email)) {
        document.getElementById('loginEmailError').textContent = 'Please enter a valid email or 10-digit mobile number';
        document.getElementById('loginEmailError').style.display = 'block';
        hasError = true;
    }
    
    // Validate password
    if (password.length < 6) {
        document.getElementById('loginPasswordError').textContent = 'Password must be at least 6 characters';
        document.getElementById('loginPasswordError').style.display = 'block';
        hasError = true;
    }
    
    if (!hasError) {
        // Show success and redirect (in real app, verify with backend)
        document.getElementById('loginSuccess').textContent = 'Login successful! Redirecting...';
        document.getElementById('loginSuccess').style.display = 'block';
        
        // Redirect to user info page
        setTimeout(() => {
            window.location.href = 'userinfo.html';
        }, 1500);
    }
    
}