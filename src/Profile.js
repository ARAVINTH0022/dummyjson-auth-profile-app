function Profile({ onLogout }) {
  // useState variable to save the user object returned from the API
  const [user, setUser] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [errorMsg, setErrorMsg] = React.useState('');

  // useEffect to send a fetch request to https://dummyjson.com/users/${id} only once on mount
  React.useEffect(() => {
    const savedId = localStorage.getItem('id');
    const savedToken = localStorage.getItem('token');

    if (!savedId) {
      setErrorMsg('No user ID found in LocalStorage. Please login first.');
      setLoading(false);
      return;
    }

    fetch(`https://dummyjson.com/users/${savedId}`, {
      headers: {
        'Authorization': `Bearer ${savedToken}`
      }
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch user profile data.');
        return res.json();
      })
      .then(data => {
        setUser(data);
        setLoading(false);
      })
      .catch(err => {
        console.warn('Profile fetch error:', err);
        // Fallback to saved userData if available
        const localUserData = localStorage.getItem('userData');
        if (localUserData) {
          setUser(JSON.parse(localUserData));
        } else {
          setErrorMsg('Error fetching profile information from API.');
        }
        setLoading(false);
      });
  }, []); // Empty dependency array ensures fetch runs only once

  const handleLogoutClick = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('id');
    localStorage.removeItem('userData');
    if (onLogout) {
      onLogout();
    }
  };

  if (loading) {
    return (
      <div class="loading-container">
        <i class="fa-solid fa-spinner fa-spin"></i> Fetching User Profile Information...
      </div>
    );
  }

  if (errorMsg && !user) {
    return (
      <div class="error-container">
        <p class="error-text">⚠️ {errorMsg}</p>
        <button class="btn-logout" onClick={handleLogoutClick}>Return to Login</button>
      </div>
    );
  }

  return (
    <div class="profile-card-wrapper">
      <div class="profile-card">
        
        {/* PROFILE HEADER BANNER */}
        <div class="profile-header">
          <img src={user.image || 'https://dummyjson.com/icon/atuny0/128'} alt={user.username} class="profile-avatar" />
          <div class="profile-title-box">
            <h2>{user.firstName} {user.maidenName || ''} {user.lastName}</h2>
            <p class="username-badge">@{user.username} • ID: #{user.id}</p>
          </div>
          <button class="btn-logout" onClick={handleLogoutClick} title="Logout">
            <i class="fa-solid fa-right-from-bracket"></i> Logout
          </button>
        </div>

        {/* USER INFORMATION GRID */}
        <div class="info-sections-grid">
          
          {/* Personal Info */}
          <div class="info-section">
            <h3><i class="fa-solid fa-user"></i> Personal Information</h3>
            <div class="info-item"><span>Email:</span> <strong>{user.email || 'N/A'}</strong></div>
            <div class="info-item"><span>Phone:</span> <strong>{user.phone || 'N/A'}</strong></div>
            <div class="info-item"><span>Age / Gender:</span> <strong>{user.age} yrs • {user.gender}</strong></div>
            <div class="info-item"><span>Birth Date:</span> <strong>{user.birthDate || 'N/A'}</strong></div>
            <div class="info-item"><span>Blood Group:</span> <strong>{user.bloodGroup || 'A+'}</strong></div>
          </div>

          {/* Location / Address */}
          <div class="info-section">
            <h3><i class="fa-solid fa-location-dot"></i> Address Location</h3>
            <div class="info-item"><span>Address:</span> <strong>{user.address ? user.address.address : 'N/A'}</strong></div>
            <div class="info-item"><span>City:</span> <strong>{user.address ? user.address.city : 'N/A'}</strong></div>
            <div class="info-item"><span>State:</span> <strong>{user.address ? user.address.state : 'N/A'}</strong></div>
            <div class="info-item"><span>Postal Code:</span> <strong>{user.address ? user.address.postalCode : 'N/A'}</strong></div>
          </div>

          {/* Company & Occupation */}
          <div class="info-section">
            <h3><i class="fa-solid fa-briefcase"></i> Work & Company</h3>
            <div class="info-item"><span>Company:</span> <strong>{user.company ? user.company.name : 'N/A'}</strong></div>
            <div class="info-item"><span>Department:</span> <strong>{user.company ? user.company.department : 'N/A'}</strong></div>
            <div class="info-item"><span>Job Title:</span> <strong>{user.company ? user.company.title : 'N/A'}</strong></div>
          </div>

          {/* Education & Network */}
          <div class="info-section">
            <h3><i class="fa-solid fa-graduation-cap"></i> Education & Network</h3>
            <div class="info-item"><span>University:</span> <strong>{user.university || 'N/A'}</strong></div>
            <div class="info-item"><span>IP Address:</span> <strong>{user.ip || '192.168.1.1'}</strong></div>
            <div class="info-item"><span>MAC Address:</span> <strong>{user.macAddress || 'N/A'}</strong></div>
          </div>

        </div>

      </div>
    </div>
  );
}
