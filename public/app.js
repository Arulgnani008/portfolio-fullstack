const projectGrid = document.querySelector("#projectGrid");
const skillList = document.querySelector("#skillList");
const statsBand = document.querySelector("#stats");
const availability = document.querySelector("#availability");

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderProfile(profile) {
  document.querySelector(".hero h1").textContent = profile.name;
  document.querySelector(".eyebrow").textContent = profile.role;
  availability.textContent = `${profile.availability}. Based in ${profile.location}.`;

  statsBand.innerHTML = profile.stats
    .map(
      (stat) => `
        <div class="stat">
          <strong>${escapeHtml(stat.value)}</strong>
          <span>${escapeHtml(stat.label)}</span>
        </div>
      `
    )
    .join("");

  skillList.innerHTML = profile.skills
    .map((skill) => `<span class="pill">${escapeHtml(skill)}</span>`)
    .join("");
}

function renderProjects(projects) {
  if (!projects.length) {
    projectGrid.innerHTML = '<div class="loading">No projects found yet.</div>';
    return;
  }

  projectGrid.innerHTML = projects
    .map(
      (project) => `
        <article class="project-card">
          <div class="project-meta">
            <span>${escapeHtml(project.category)}</span>
            <span>${escapeHtml(project.year)}</span>
          </div>
          <h3>${escapeHtml(project.title)}</h3>
          <p>${escapeHtml(project.summary)}</p>
          <p>${escapeHtml(project.impact)}</p>
          <div class="tech-list">
            ${(project.tech || [])
              .map((tech) => `<span class="pill">${escapeHtml(tech)}</span>`)
              .join("")}
          </div>
          <div class="card-links">
            <a href="${escapeHtml(project.repo)}" target="_blank" rel="noreferrer">Repository</a>
            <a href="${escapeHtml(project.demo)}" target="_blank" rel="noreferrer">Demo</a>
          </div>
        </article>
      `
    )
    .join("");
}

async function loadPortfolio() {
  projectGrid.innerHTML = '<div class="loading">Loading projects from the API...</div>';

  try {
    const [profileResponse, projectResponse] = await Promise.all([
      fetch("/api/profile"),
      fetch("/api/projects")
    ]);

    if (!profileResponse.ok || !projectResponse.ok) {
      throw new Error("API request failed");
    }

    const [profile, projects] = await Promise.all([
      profileResponse.json(),
      projectResponse.json()
    ]);

    renderProfile(profile);
    renderProjects(projects);
  } catch (error) {
    projectGrid.innerHTML =
      '<div class="error">Could not load the portfolio API. Start the Express server and refresh this page.</div>';
  }
}

loadPortfolio();
