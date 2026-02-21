// ============================================
// StockX — Login & Authentication
// ============================================

function renderLoginPage() {
  return `
    <div class="login-overlay" id="login-overlay">
      <div class="login-bg">
        <div class="login-bg-gradient"></div>
        <div class="login-bg-grid"></div>
        <div class="login-particles">
          <div class="particle p1"></div>
          <div class="particle p2"></div>
          <div class="particle p3"></div>
          <div class="particle p4"></div>
          <div class="particle p5"></div>
          <div class="particle p6"></div>
        </div>
      </div>

      <div class="login-container animate-scale-in">
        <div class="login-left">
          <div class="login-hero">
            <div class="login-logo-large">
              <div class="sidebar-logo" style="width:56px;height:56px;font-size:24px;border-radius:16px">SX</div>
              <h1 class="login-brand">StockX</h1>
            </div>
            <p class="login-tagline">Premium Stock Insights<br>for the Indian Market</p>
            <div class="login-features">
              <div class="login-feature"><span class="login-feature-icon">📊</span><span>Real-time market data & analytics</span></div>
              <div class="login-feature"><span class="login-feature-icon">🧠</span><span>AI-powered buy/hold/sell signals</span></div>
              <div class="login-feature"><span class="login-feature-icon">📈</span><span>Interactive charts & comparisons</span></div>
              <div class="login-feature"><span class="login-feature-icon">🎓</span><span>Learn investing from scratch</span></div>
            </div>
          </div>
        </div>

        <div class="login-right">
          <div class="login-card">
            <div class="login-card-header">
              <h2 id="login-title">Welcome Back</h2>
              <p id="login-subtitle" style="color: var(--text-tertiary); font-size: 14px; margin-top: 4px">Sign in to your StockX account</p>
            </div>

            <div id="login-form-container">
              <!-- Login Form -->
              <div id="login-form">
                <div class="form-group">
                  <label class="form-label" for="login-email">Email Address</label>
                  <input type="email" class="form-input" id="login-email" placeholder="you@example.com" autocomplete="email">
                </div>
                <div class="form-group">
                  <label class="form-label" for="login-password">Password</label>
                  <input type="password" class="form-input" id="login-password" placeholder="Enter your password" autocomplete="current-password">
                </div>
                <div class="flex justify-between items-center" style="margin-bottom: 20px">
                  <label class="form-checkbox">
                    <input type="checkbox" id="remember-me" checked>
                    <span>Remember me</span>
                  </label>
                  <a class="form-link" onclick="event.preventDefault()">Forgot password?</a>
                </div>
                <button class="btn-primary btn-full" onclick="handleLogin()">
                  Sign In →
                </button>
                <div class="login-divider">
                  <span>or continue with</span>
                </div>
                <div class="login-social">
                  <button class="btn-social" onclick="handleGoogleLogin()">
                    <span>G</span> Google
                  </button>
                  <button class="btn-social" onclick="handleLogin()">
                    <span>📱</span> Phone
                  </button>
                </div>
                <p class="login-switch">
                  Don't have an account? <a class="form-link" onclick="showSignupForm()">Create one</a>
                </p>
              </div>

              <!-- Signup Form (hidden initially) -->
              <div id="signup-form" style="display: none">
                <div class="form-group">
                  <label class="form-label" for="signup-name">Full Name</label>
                  <input type="text" class="form-input" id="signup-name" placeholder="Your full name">
                </div>
                <div class="form-group">
                  <label class="form-label" for="signup-email">Email Address</label>
                  <input type="email" class="form-input" id="signup-email" placeholder="you@example.com">
                </div>
                <div class="form-group">
                  <label class="form-label" for="signup-password">Password</label>
                  <input type="password" class="form-input" id="signup-password" placeholder="Min 8 characters">
                </div>
                <div class="form-group">
                  <label class="form-checkbox">
                    <input type="checkbox" checked>
                    <span style="font-size: 13px">I agree to the <a class="form-link">Terms of Service</a> and <a class="form-link">Privacy Policy</a></span>
                  </label>
                </div>
                <button class="btn-primary btn-full" onclick="handleSignup()">
                  Create Account →
                </button>
                <p class="login-switch">
                  Already have an account? <a class="form-link" onclick="showLoginForm()">Sign in</a>
                </p>
              </div>
            </div>
          </div>

          <p style="text-align: center; font-size: 11px; color: var(--text-tertiary); margin-top: 16px">
            ⚠️ This app provides insights for educational purposes only and is not financial advice.
          </p>
        </div>
      </div>
    </div>`;
}

function showSignupForm() {
  document.getElementById('login-form').style.display = 'none';
  document.getElementById('signup-form').style.display = 'block';
  document.getElementById('login-title').textContent = 'Create Account';
  document.getElementById('login-subtitle').textContent = 'Start your investing journey with StockX';
}

function showLoginForm() {
  document.getElementById('login-form').style.display = 'block';
  document.getElementById('signup-form').style.display = 'none';
  document.getElementById('login-title').textContent = 'Welcome Back';
  document.getElementById('login-subtitle').textContent = 'Sign in to your StockX account';
}

function handleLogin() {
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;

  if (!email || !password) {
    alert("Please enter both email and password.");
    return;
  }

  firebase.auth().signInWithEmailAndPassword(email, password)
    .then((userCredential) => {
      hideLoginOverlay();
    })
    .catch((error) => {
      alert("Login Failed: " + error.message);
    });
}

function handleSignup() {
  const name = document.getElementById('signup-name').value;
  const email = document.getElementById('signup-email').value;
  const password = document.getElementById('signup-password').value;

  if (!name || !email || !password) {
    alert("Please fill in all fields.");
    return;
  }

  firebase.auth().createUserWithEmailAndPassword(email, password)
    .then((userCredential) => {
      // Update the display name
      return userCredential.user.updateProfile({
        displayName: name
      });
    })
    .then(() => {
      hideLoginOverlay();
    })
    .catch((error) => {
      alert("Signup Failed: " + error.message);
    });
}

function handleGoogleLogin() {
  const provider = new firebase.auth.GoogleAuthProvider();
  firebase.auth().signInWithPopup(provider)
    .then((result) => {
      hideLoginOverlay();
    })
    .catch((error) => {
      alert("Google Login Failed: " + error.message);
    });
}

function hideLoginOverlay() {
  const overlay = document.getElementById('login-overlay');
  if (overlay) {
    overlay.style.animation = 'fadeOut 0.4s ease forwards';
    setTimeout(() => {
      overlay.remove();
      // initApp is now called by the onAuthStateChanged listener in app.js
    }, 400);
  }
}

function isLoggedIn() {
  return !!firebase.auth().currentUser;
}

function getCurrentUser() {
  const user = firebase.auth().currentUser;
  if (user) {
    return {
      name: user.displayName || user.email.split('@')[0],
      email: user.email
    };
  }
  return { name: 'User' };
}

function handleLogout() {
  firebase.auth().signOut().then(() => {
    location.reload();
  });
}
