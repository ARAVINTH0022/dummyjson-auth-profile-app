function App() {
  const [currentView, setCurrentView] = React.useState(() => {
    return localStorage.getItem('token') && localStorage.getItem('id') ? 'profile' : 'login';
  });

  return (
    <div class="app-container">
      <header class="app-header">
        <h1><i class="fa-solid fa-lock"></i> DummyJSON Authentication</h1>
      </header>

      <main class="main-content">
        {currentView === 'login' ? (
          <Login onLoginSuccess={() => setCurrentView('profile')} />
        ) : (
          <Profile onLogout={() => setCurrentView('login')} />
        )}
      </main>
    </div>
  );
}

const rootElement = document.getElementById("root");
const root = ReactDOM.createRoot(rootElement);
root.render(<App />);
