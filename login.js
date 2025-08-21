document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    
    // Toggle password visibility
    window.togglePasswordVisibility = function() {
        const passwordInput = document.getElementById('password');
        const eyeIcon = document.querySelector('.toggle-password');
        
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            eyeIcon.classList.remove('fa-eye');
            eyeIcon.classList.add('fa-eye-slash');
        } else {
            passwordInput.type = 'password';
            eyeIcon.classList.remove('fa-eye-slash');
            eyeIcon.classList.add('fa-eye');
        }
    };
    
    // Form submission
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const rememberMe = document.getElementById('remember').checked;
        
        // Basic validation
        if (!email || !password) {
            alert('Please fill in all fields');
            return;
        }
        
        // Here you would typically send the data to your server
        console.log('Login attempt with:', { email, password, rememberMe });
        
        // Simulate successful login
        showLoading();
        
        setTimeout(function() {
            hideLoading();
            // Redirect to dashboard after successful login
            window.location.href = 'dashboard.html';
        }, 1500);
    });
    
    function showLoading() {
        const submitBtn = loginForm.querySelector('button[type="submit"]');
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
        submitBtn.disabled = true;
    }
    
    function hideLoading() {
        const submitBtn = loginForm.querySelector('button[type="submit"]');
        submitBtn.innerHTML = 'Login';
        submitBtn.disabled = false;
    }
    
    // Social login handlers
    document.querySelector('.google-btn').addEventListener('click', function() {
        alert('Google login would be implemented here');
    });
    
    document.querySelector('.microsoft-btn').addEventListener('click', function() {
        alert('Microsoft login would be implemented here');
    });
});