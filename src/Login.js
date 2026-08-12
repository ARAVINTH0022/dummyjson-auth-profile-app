function Login({ onLoginSuccess }) {
  const [usernameState, setUsernameState] = React.useState('');
  const [passwordState, setPasswordState] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState('');

  const handleLoginSubmit = (e) => {
    e.preventDefault();

    if (!usernameState.trim() || !passwordState) {
      setErrorMsg('Please enter both username and password.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    fetch('https://dummyjson.com/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: usernameState.trim(),
        password: passwordState,
      })
    })
      .then(res => {
        if (res.ok || res.status === 200) {
          return res.json();
        } else {
          return res.json().then(errData => {
            throw new Error(errData.message || 'Invalid username or password');
          });
        }
      })
      .then(data => {
        setLoading(false);
        if (data.token && data.id) {
          // Save token and id in local storage
          localStorage.setItem('token', data.token);
          localStorage.setItem('id', data.id);
          localStorage.setItem('userData', JSON.stringify(data));

          if (onLoginSuccess) {
            onLoginSuccess(data);
          }
        } else {
          setErrorMsg('Authentication failed: Missing token or user ID.');
        }
      })
      .catch(err => {
        setLoading(false);
        console.error('Login error:', err);
        setErrorMsg(err.message || 'Invalid credentials. Please try again.');
      });
  };

  const fillDemoCreds = (u, p) => {
    setUsernameState(u);
    setPasswordState(p);
  };

  return (
    <div class="login-card-wrapper">
      <div class="login-card">
        <h2 class="card-title">Welcome Back</h2>
        <p class="card-subtitle">Sign in to your account to continue</p>

        <form onSubmit={handleLoginSubmit} noValidate>
          <div class="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              placeholder="Enter username"
              value={usernameState}
              onChange={(e) => setUsernameState(e.target.value)}
              required
            />
          </div>

          <div class="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Enter password"
              value={passwordState}
              onChange={(e) => setPasswordState(e.target.value)}
              required
            />
          </div>

          {errorMsg && <p class="error-msg">⚠️ {errorMsg}</p>}

          <button type="submit" class="btn-login" disabled={loading}>
            {loading ? 'Authenticating...' : 'Login'}
          </button>
        </form>

        {/* Demo Credentials Quick Fill */}
        <div class="demo-creds-box">
          <p class="demo-title">Test Credentials (Click to fill):</p>
          <div class="demo-buttons">
            <button type="button" class="btn-demo" onClick={() => fillDemoCreds('atuny0', '9uQFF1Lh')}>
              atuny0 / 9uQFF1Lh
            </button>
            <button type="button" class="btn-demo" onClick={() => fillDemoCreds('hbingley1', 'CQutx25i8r')}>
              hbingley1 / CQutx25i8r
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
