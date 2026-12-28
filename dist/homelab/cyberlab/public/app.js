async function readJson(url, options) {
  const response = await fetch(url, options);
  return response.json();
}

document.getElementById("loadUser").addEventListener("click", async () => {
  const id = document.getElementById("userId").value;
  const result = await readJson(`/api/user?id=${encodeURIComponent(id)}`);
  document.getElementById("userResult").textContent = JSON.stringify(result, null, 2);
});

document.getElementById("runReflect").addEventListener("click", async () => {
  const text = document.getElementById("xssInput").value;
  const result = await readJson(`/api/reflect?text=${encodeURIComponent(text)}`);
  document.getElementById("reflectResult").innerHTML = result.html;
});

document.getElementById("login").addEventListener("click", async () => {
  const username = document.getElementById("loginName").value;
  const password = document.getElementById("loginPassword").value;
  const result = await readJson("/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });
  document.getElementById("loginResult").textContent = JSON.stringify(result, null, 2);
});

document.getElementById("search").addEventListener("click", async () => {
  const query = document.getElementById("searchInput").value;
  const result = await readJson(`/api/search?q=${encodeURIComponent(query)}`);
  document.getElementById("searchResult").textContent = JSON.stringify(result, null, 2);
});
