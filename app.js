const projectsGrid = document.getElementById("projectsGrid");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

document.getElementById("year").textContent = new Date().getFullYear();

const fallbackProjects = [
  { title: "Crop Disease Detection", description: "A machine-learning project concept focused on identifying crop diseases from leaf images and supporting early awareness.", tech: ["Python", "Machine Learning"], link: "" },
  { title: "Personal Portfolio Website", description: "A responsive portfolio with a Node.js API and MongoDB storage for project details and contact messages.", tech: ["HTML", "CSS", "JavaScript", "Node.js", "MongoDB"], link: "" },
  { title: "Learning & Data Analytics", description: "A space to document data analytics practice, visualisations, and the AI/ML concepts I am exploring.", tech: ["Python", "Data Analytics"], link: "" }
];

function safeExternalLink(url) {
  try {
    const parsed = new URL(url);
    return ["http:", "https:"].includes(parsed.protocol) ? parsed.href : "";
  } catch { return ""; }
}

function renderProjects(projects) {
  projectsGrid.innerHTML = "";
  projects.forEach((project, index) => {
    const card = document.createElement("article");
    card.className = "project-card";
    const number = document.createElement("div");
    number.className = "project-number";
    number.textContent = `0${index + 1} / PROJECT`;
    const title = document.createElement("h3");
    title.textContent = project.title;
    const description = document.createElement("p");
    description.textContent = project.description;
    const tags = document.createElement("div");
    tags.className = "tags";
    (project.tech || []).forEach(item => {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = item;
      tags.appendChild(tag);
    });
    card.append(number, title, description, tags);
    const link = safeExternalLink(project.link || "");
    if (link) {
      const anchor = document.createElement("a");
      anchor.className = "project-link";
      anchor.href = link;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.textContent = "View project ↗";
      card.appendChild(anchor);
    }
    projectsGrid.appendChild(card);
  });
}

async function loadProjects() {
  try {
    const response = await fetch("/api/projects");
    if (!response.ok) throw new Error("API unavailable");
    const projects = await response.json();
    renderProjects(projects.length ? projects : fallbackProjects);
  } catch {
    renderProjects(fallbackProjects);
  }
}
loadProjects();

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const submitButton = contactForm.querySelector("button");
  submitButton.disabled = true;
  formStatus.textContent = "Sending…";
  const payload = Object.fromEntries(new FormData(contactForm).entries());
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "Message could not be sent.");
    formStatus.textContent = result.message;
    contactForm.reset();
  } catch (error) {
    formStatus.textContent = error.message || "Server is unavailable. Please try again later.";
  } finally {
    submitButton.disabled = false;
  }
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));