//need to add a back button if i have time

export default function Login() {
  const isSignup = new URLSearchParams(window.location.search).get('mode') === 'signup';

  async function handleSubmit(event) {
    event.preventDefault();
    const usernameInput = event.currentTarget.elements.username;
    usernameInput.value = usernameInput.value.trim();
    if (!usernameInput.reportValidity()) return;

    let response;

    //oops this is gross
    if (isSignup) {
        response = await fetch('/api/create-account', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username: usernameInput.value })
        });
    } else {
        response = await fetch("/api/check-account", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username: usernameInput.value })
        })
    }

    if (response.ok) {
            sessionStorage.setItem('username', usernameInput.value);
            window.location.href = '/templates';
    } else {      
        //add more robust error handling if time
         alert(isSignup ? "Username Taken" : "Username not Found");
         console.log("Error code:", response.status);
    }

  }

  return (
    <main className="landing">
      <form className="login-form" onSubmit={handleSubmit}>
        <label>Username<input name="username" autoComplete="username" required /></label>
        <button className="button" type="submit">{isSignup ? 'Create account' : 'Log in'}</button>
      </form>
    </main>
  );
}
