console.log("app.js loaded ✔");

async function getProjects() {
  try {
    const token = localStorage.getItem("token");

    console.log("Token:", token);

    if (!token) {
      alert("Not logged in. Redirecting...");
      window.location.href = "/login.html";
      return;
    }

const res = await fetch("http://localhost:5000/api/projects", {
  method: "GET",
  headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${token}`
  }
});

    console.log("Status:", res.status);

    if (!res.ok) {
      throw new Error("API error: " + res.status);
    }

    const data = await res.json();
    console.log("Projects:", data);

    let html = "";

    if (data.length === 0) {
      html = "<p>No projects found</p>";
    } else {
      data.forEach(p => {
        html += `
          <div class="card">
            <h3>${p.name}</h3>
            <p>${p.description}</p>
          </div>
        `;
      });
    }

    document.getElementById("projects").innerHTML = html;

  } catch (err) {
    console.log("ERROR:", err);
    alert("Something went wrong. Check console.");
  }
}
