// List of projects stored in a simple array
const projects = [
  {
    number: "01",
    title: "TU Dublin Smart Timetable App (Jun 2026 – Present)",
    group: "TU Dublin",
    year: "Year 4 · Personal",
    summary: "Personal offline-first Android app built with Kotlin, Jetpack Compose, and Room Database. Features ~5ms stale-while-revalidate caching, REST API sync, background diffing alerts, rate limiting, and crash recovery.",
    repo: "https://github.com/Izzeddin-Hammad/TUD-TimeTable-APP"
  },
  {
    number: "02",
    title: "Multi-Vendor E-Commerce Web App (Feb 2025 – May 2025)",
    group: "TU Dublin",
    year: "Year 2 · Project",
    summary: "Team full-stack hardware store platform with vendor product listings, sales analytics, Google authentication, payment processing, and admin controls using Python, Django, SQLite, Bootstrap, HTML/CSS, and Shell scripting.",
    repo: ""
  },
  {
    number: "03",
    title: "GitLab to OpsLevel Service Badges",
    group: "Workhuman",
    year: "Year 3 · Placement",
    summary: "Automated clickable service maturity badges on GitLab repositories via OpsLevel and GitLab APIs and the onboarding CLI, using idempotent updates so re-running never creates duplicate badges.",
    repo: ""
  },
  {
    number: "04",
    title: "Repository Ownership Automation Service",
    group: "Workhuman",
    year: "Year 3 · Placement",
    summary: "Python service keeping GitLab and OpsLevel ownership aligned using fixed IDs instead of team tags, with a dry-run mode, Slack drift alerts, daily GitLab CI jobs, Terraform, AWS Lambda, and Jenkins.",
    repo: ""
  },
  {
    number: "05",
    title: "Interactive Portfolio Website (2026)",
    group: "TU Dublin",
    year: "Year 4 · Data Visualisation",
    summary: "One-page responsive portfolio for the Data Visualisation module, built with Bootstrap 5, custom CSS and vanilla JavaScript. Includes dynamic project filtering, a contact modal and client-side form validation.",
    repo: "https://github.com/Izzeddin-Hammad/Portfolio"
  }
];

// Feature 1 (Dynamic Content): Build and filter project cards on the page
function showProjects(selectedGroup) {
  const grid = document.getElementById("projects-grid");
  const counter = document.getElementById("project-count");

  // Reset all 3 filter buttons to light style
  document.getElementById("btn-all").className = "btn btn-outline-dark";
  document.getElementById("btn-tud").className = "btn btn-outline-dark";
  document.getElementById("btn-workhuman").className = "btn btn-outline-dark";

  // Highlight the clicked button in dark style
  if (selectedGroup === "All") {
    document.getElementById("btn-all").className = "btn btn-dark";
  } else if (selectedGroup === "TU Dublin") {
    document.getElementById("btn-tud").className = "btn btn-dark";
  } else if (selectedGroup === "Workhuman") {
    document.getElementById("btn-workhuman").className = "btn btn-dark";
  }

  let html = "";
  let count = 0;

  // Loop through the projects array
  for (let i = 0; i < projects.length; i++) {
    const project = projects[i];

    if (selectedGroup === "All" || project.group === selectedGroup) {
      count = count + 1;

      // Only add a repo button if the project has a GitHub link
      let repoButton = "";
      if (project.repo !== "") {
        repoButton = `<a href="${project.repo}" target="_blank" rel="noopener" class="btn btn-sm btn-outline-accent mt-2">View GitHub Repo</a>`;
      }

      html += `
        <div class="col-md-6">
          <div class="card h-100 shadow-sm project-card">
            <div class="project-cover">${project.number}</div>
            <div class="card-body">
              <span class="badge bg-dark mb-2">${project.group}</span>
              <span class="badge bg-light text-dark border ms-1 mb-2">${project.year}</span>
              <h3 class="h5 card-title fw-bold">${project.title}</h3>
              <p class="card-text text-secondary">${project.summary}</p>
              ${repoButton}
            </div>
          </div>
        </div>
      `;
    }
  }

  // Add all matching cards to the page in one go
  grid.innerHTML = html;

  // Update the text showing how many projects are visible
  if (count === 1) {
    counter.textContent = "Showing 1 project";
  } else {
    counter.textContent = "Showing " + count + " projects";
  }
}

// Feature 2: Validate the contact form and show a dynamic reply message
function sendMessage() {
  const nameInput = document.getElementById("visitor-name");
  const messageInput = document.getElementById("visitor-message");
  const feedback = document.getElementById("form-feedback");

  const name = nameInput.value.trim();
  const message = messageInput.value.trim();

  if (name === "" || message === "") {
    feedback.className = "mt-3 mb-0 text-danger fw-semibold";
    feedback.textContent = "Please fill in both your name and message.";
  } else {
    feedback.className = "mt-3 mb-0 text-success fw-semibold";
    feedback.textContent = "Thanks, " + name + "! This demo form doesn't send email. Please message me at izzeddinhammad@gmail.com.";
    nameInput.value = "";
    messageInput.value = "";
  }
}

// Show all projects when the page first loads
showProjects("All");
