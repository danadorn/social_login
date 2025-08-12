import React from 'react';
import { useLoginWithFacebook } from './components/Facebook';
import { useLoginWithGoogle } from './components/Google';
import { useLogin } from './components/Github'; // Assuming this is the correct import for GitHub login
const App = () => {
  const {
    login: githubLogin,
    logout: githubLogout,
    isPending: githubPending,
    user: githubUser
  } = useLogin();

  const {
    facebookLogin,
    logout: facebookLogout,
    isPending: facebookPending,
    user: facebookUser
  } = useLoginWithFacebook();

  const {
    googleLogin,
    logout: googleLogout,
    isPending: googlePending,
    user: googleUser
  } = useLoginWithGoogle();

  // Use whichever user is logged in (same Firebase auth)
  const currentUser = githubUser || facebookUser || googleUser;
  const isPending = githubPending || facebookPending || googlePending;

  const getProvider = () => {
    if (githubUser) return 'GitHub';
    if (facebookUser) return 'Facebook';
    if (googleUser) return 'Google';
    return '';
  };

  const handleLogout = () => {
    if (githubUser) {
      githubLogout();
    } else if (facebookUser) {
      facebookLogout();
    } else if (googleUser) {
      googleLogout();
    }
  };

  return (
    <div>
      <h1>OAuth Login Demo</h1>

      {currentUser ? (
        <div>
          <h2>Welcome, {currentUser.displayName || currentUser.email}!</h2>
          <p>You are logged in with {getProvider()}</p>
          <div style={{ margin: '10px 0' }}>
            {currentUser.photoURL ? (
              <img
                src={currentUser.photoURL}
                alt="Profile"
                style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '50%',
                  border: '2px solid #ccc'
                }}
                onError={(e) => {
                  console.log('Image failed to load:', currentUser.photoURL);
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
            ) : null}

            <div
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                backgroundColor: '#007bff',
                color: 'white',
                display: currentUser.photoURL ? 'none' : 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                fontWeight: 'bold'
              }}
            >
              {(currentUser.displayName || currentUser.email || 'U')
                .charAt(0)
                .toUpperCase()}
            </div>
          </div>

          <button className="btn" onClick={handleLogout} disabled={isPending}>
            {isPending ? "Signing out..." : "Sign Out"}
          </button>
        </div>
      ) : (
        <div>
          <h2>Login with Google</h2>
          <div className="App">
            <button className="btn" onClick={googleLogin} disabled={googlePending}>
              {googlePending ? "Loading..." : "Login With Google"}
            </button>
          </div>

          <h2>Login with GitHub</h2>
          <div className="App">
            <button className="btn" onClick={githubLogin} disabled={githubPending}>
              {githubPending ? "Loading..." : "Login With GitHub"}
            </button>
          </div>

          <h2>Login with Facebook</h2>
          <div className="App">
            <button className="btn" onClick={facebookLogin} disabled={facebookPending}>
              {facebookPending ? "Loading..." : "Login With Facebook"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
