const form = document.getElementById('auth-form');
const formTitle = document.getElementById('form-title');
const nameFields = document.getElementById('name-fields');
const toggleBtn = document.getElementById('toggle-btn');
const toggleText = document.getElementById('toggle-text');
const errorMsg = document.getElementById('error-msg');
const submitBtn = form.querySelector('button[type="submit"]');

let isLogin = true;

// health check
fetch('/api/auth/login').then(r => {
    if (r.status === 404) console.log('API Endpoint probably exists (404 on GET is expected for POST route)');
}).catch(e => {
    console.error('Connection Check Failed:', e);
    errorMsg.textContent = 'Warning: Cannot connect to server. Is it running?';
    errorMsg.style.display = 'block';
});

// Check URL params
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('mode') === 'register') {
    toggleMode();
}

function toggleMode() {
    isLogin = !isLogin;
    if (isLogin) {
        formTitle.textContent = 'Login';
        nameFields.style.display = 'none';
        toggleText.textContent = "Don't have an account?";
        toggleBtn.textContent = 'Register';
        nameFields.querySelectorAll('input').forEach(i => i.removeAttribute('required'));
    } else {
        formTitle.textContent = 'Register';
        nameFields.style.display = 'block';
        toggleText.textContent = "Already have an account?";
        toggleBtn.textContent = 'Login';
        nameFields.querySelectorAll('input').forEach(i => i.setAttribute('required', 'true'));
    }
    errorMsg.style.display = 'none';
}

toggleBtn.addEventListener('click', (e) => {
    e.preventDefault();
    toggleMode();
});

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorMsg.style.display = 'none';
    submitBtn.disabled = true;
    submitBtn.textContent = 'Processing...';

    const formData = new FormData(form);
    let data = Object.fromEntries(formData.entries()); // Use let for modification

    // Logic cleanup
    if (isLogin) {
        // For login, we only need email/pass. 
        // Remove others to avoid sending extra data that might confuse strict parsers (if any)
        const { email, password } = data;
        data = { email, password };
    } else {
        data.role = 'USER';
    }

    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    console.log('Submitting to:', endpoint, data);

    try {
        const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await res.json();
        console.log('Response:', res.status, result);

        if (!res.ok) {
            throw new Error(JSON.stringify(result.error) || 'Operation failed');
        }

        if (isLogin) {
            localStorage.setItem('token', result.token);
            localStorage.setItem('user', JSON.stringify(result.user));
            window.location.href = '/dashboard.html';
        } else {
            // Auto login logic
            console.log('Registration success. Auto-logging in...');
            const loginRes = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: data.email, password: data.password })
            });

            if (!loginRes.ok) {
                alert('Registration successful! Please login manually.');
                window.location.reload();
                return;
            }

            const loginResult = await loginRes.json();
            localStorage.setItem('token', loginResult.token);
            localStorage.setItem('user', JSON.stringify(loginResult.user));
            window.location.href = '/dashboard.html';
        }

    } catch (err) {
        console.error('Submission Error:', err);
        let msg = err.message;
        if (msg.includes('Failed to fetch')) msg = 'Network Error: Cannot reach server.';
        errorMsg.textContent = msg;
        errorMsg.style.display = 'block';

        // Also alert for visibility since user says "not working"
        // alert('Error: ' + msg); 
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit';
    }
});
