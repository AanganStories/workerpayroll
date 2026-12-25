    (async () => {
      await window.SeleryAuth.ensureConfig();
      const openMainApp = session => {
        const route = session.permission === 'full' ? 'workers' : 'attendance';
        window.location.replace(`app.html?route=${route}&v=${Date.now()}`);
      };
      if (window.SeleryAuth.getSession()) {
        openMainApp(window.SeleryAuth.getSession());
        return;
      }

      const form = document.getElementById('loginForm');
      const username = document.getElementById('username');
      const password = document.getElementById('password');
      const error = document.getElementById('loginError');
      const button = document.getElementById('loginButton');
      const toggle = document.getElementById('togglePassword');

      toggle.addEventListener('click', () => {
        const visible = password.type === 'text';
        password.type = visible ? 'password' : 'text';
        toggle.textContent = visible ? 'Show' : 'Hide';
      });
      form.addEventListener('submit', async event => {
        event.preventDefault();
        error.textContent = '';
        if (!username.value.trim() || password.value.length < 6) {
          error.textContent = 'Enter your username and a valid password.';
          return;
        }
        button.disabled = true;
        button.textContent = 'Signing in…';
        try {
          const session = await window.SeleryAuth.login(username.value, password.value);
          openMainApp(session);
        } catch (loginError) {
          console.error('Login request failed.', loginError);
          if (loginError.message === 'Google Sheets backend is not configured.') {
            error.textContent = 'Sign-in is unavailable right now. Please contact your administrator.';
          } else if (loginError.message === 'No internet connection.') {
            error.textContent = 'Internet connection required to sign in.';
          } else if (loginError.message === 'Invalid username or password.') {
            error.textContent = 'Username or password is incorrect.';
          } else {
            error.textContent = 'We could not sign you in. Please try again or contact your administrator.';
          }
          button.disabled = false;
          button.textContent = 'LOGIN';
          password.select();
        }
      });
    })();

