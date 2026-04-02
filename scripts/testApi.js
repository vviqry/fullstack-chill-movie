
async function getValidToken() {
  try {
    const res = await fetch('http://localhost:3000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@demo.com', password: 'password123' })
    });
    const d = await res.json();
    console.log("Login response:", JSON.stringify(d, null, 2));
    if (d.data) return d.data.token;
  } catch (err) {
    console.error("Failed to login", err);
  }
}

getValidToken();
