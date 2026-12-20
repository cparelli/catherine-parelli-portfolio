const projectMessage = document.getElementById("project-message");
const currentYear = document.getElementById("current-year");

if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) {
    element.className = className;
  }
  if (text !== undefined) {
    element.textContent = text;
  }
  return element;
}

function appendList(parent, values, className) {
  if (!Array.isArray(values)) {
    return false;
  }

  const items = values.filter((value) => typeof value === "string" && value.trim());
  if (items.length === 0) {
    return false;
  }

  const list = makeElement("ul", className);
  items.forEach((value) => list.append(makeElement("li", "", value)));
  parent.append(list);
  return true;
}

function appendTags(parent, values, className) {
  if (!Array.isArray(values)) {
    return;
  }

  const items = values.filter((value) => typeof value === "string" && value.trim());
  if (items.length === 0) {
    return;
  }

  const list = makeElement("ul", className);
  list.setAttribute("aria-label", className === "category-list" ? "Project disciplines" : "Project skills");
  items.forEach((value) => list.append(makeElement("li", "", value)));
  parent.append(list);
}

function makeProjectCard(project) {
  const card = makeElement("article", "project-card");
  const link = makeElement("a", "project-card-link");
  link.href = `project.html?id=${encodeURIComponent(String(project.id))}`;
  link.setAttribute("aria-label", `View project: ${project.title}`);

  const firstGalleryImage = Array.isArray(project.images)
    ? project.images.find((image) => image && typeof image.src === "string" && image.src.trim())
    : null;
  const cardImage = typeof project.image === "string" && project.image.trim()
    ? project.image
    : firstGalleryImage && firstGalleryImage.src;
  const cardImageAlt = typeof project.image === "string" && project.image.trim()
    ? project.imageAlt
    : firstGalleryImage && firstGalleryImage.alt;

  if (cardImage) {
    const image = makeElement("img", "project-card-image");
    image.src = cardImage;
    image.alt = typeof cardImageAlt === "string" ? cardImageAlt : "";
    image.loading = "lazy";
    link.append(image);
  }

  const body = makeElement("div", "project-card-body");
  appendTags(body, project.categories, "category-list");
  const heading = makeElement("h3", "project-card-title", project.title);
  body.append(heading);
  body.append(makeElement("p", "project-card-summary", project.summary));
  appendTags(body, [...(project.technicalSkills || []), ...(project.technologies || [])], "skill-tags");
  link.append(body);
  card.append(link);
  return card;
}

function initProjectGallery(projects) {
  const grid = document.getElementById("project-grid");
  const search = document.getElementById("filter-input");
  const categoryTabs = Array.from(document.querySelectorAll(".category-tab"));
  const count = document.getElementById("project-count");
  if (!grid || !(search instanceof HTMLInputElement)
    || categoryTabs.length === 0 || !count) {
    throw new Error("The project gallery is missing its filter controls.");
  }

  let selectedCategory = "all";
  const cards = projects.map((project) => ({
    project,
    element: makeProjectCard(project),
  }));
  grid.append(...cards.map((item) => item.element));

  const filter = () => {
    const query = search.value.trim().toLocaleLowerCase();
    let visibleCount = 0;

    cards.forEach(({ project, element }) => {
      const searchableText = [
        project.title,
        project.summary,
        ...(project.categories || []),
        ...(project.technicalSkills || []),
        ...(project.technologies || []),
      ].join(" ").toLocaleLowerCase();
      const matchesQuery = searchableText.includes(query);
      const matchesCategory = selectedCategory === "all"
        || (Array.isArray(project.categories) && project.categories.includes(selectedCategory));
      const isVisible = matchesQuery && matchesCategory;
      element.hidden = !isVisible;
      if (isVisible) {
        visibleCount += 1;
      }
    });

    count.textContent = `Showing ${visibleCount} of ${projects.length} projects`;
  };

  search.addEventListener("input", filter);
  categoryTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      selectedCategory = tab.dataset.category || "all";
      categoryTabs.forEach((categoryTab) => {
        const isSelected = categoryTab === tab;
        categoryTab.classList.toggle("is-active", isSelected);
        categoryTab.setAttribute("aria-pressed", String(isSelected));
      });
      filter();
    });
  });
  filter();
}

function appendDetailSection(parent, title, values) {
  if (!Array.isArray(values) || values.length === 0) {
    return;
  }
  const section = makeElement("section", "detail-section");
  section.append(makeElement("h2", "", title));
  if (!appendList(section, values, "detail-list")) {
    return;
  }
  parent.append(section);
}

function appendParagraphSection(parent, title, content) {
  if (typeof content !== "string" || !content.trim()) {
    return;
  }
  const section = makeElement("section", "detail-section");
  section.append(makeElement("h2", "", title));
  section.append(makeElement("p", "", content));
  parent.append(section);
}

function appendGallery(parent, images) {
  if (!Array.isArray(images) || images.length === 0) {
    return;
  }
  const validImages = images.filter((image) => image && typeof image.src === "string" && image.src.trim());
  if (validImages.length === 0) {
    return;
  }

  const section = makeElement("section", "detail-section gallery-section");
  section.append(makeElement("h2", "", "Project gallery"));
  const gallery = makeElement("div", "image-gallery");
  validImages.forEach((item) => {
    const figure = makeElement("figure", "gallery-item");
    const image = makeElement("img");
    image.src = item.src;
    image.alt = typeof item.alt === "string" ? item.alt : "";
    image.loading = "lazy";
    figure.append(image);
    if (typeof item.caption === "string" && item.caption.trim()) {
      figure.append(makeElement("figcaption", "", item.caption));
    }
    gallery.append(figure);
  });
  section.append(gallery);
  parent.append(section);
}

function appendResources(parent, resources) {
  if (!Array.isArray(resources)) {
    return;
  }
  const validResources = resources.filter((resource) => {
    if (!resource || typeof resource.label !== "string" || typeof resource.url !== "string") {
      return false;
    }
    try {
      const url = new URL(resource.url, window.location.href);
      return url.protocol === "https:" || url.protocol === "http:";
    } catch {
      return false;
    }
  });
  if (validResources.length === 0) {
    return;
  }

  const section = makeElement("section", "detail-section resources-section");
  section.append(makeElement("h2", "", "Project resources"));
  const list = makeElement("ul", "resource-list");
  validResources.forEach((resource) => {
    const item = makeElement("li");
    const link = makeElement("a", "text-link", resource.label);
    link.href = resource.url;
    if (/^https?:\/\//i.test(resource.url)) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    item.append(link);
    list.append(item);
  });
  section.append(list);
  parent.append(section);
}

function renderProjectDetail(project) {
  const article = document.getElementById("project-detail-content");
  if (!article) {
    throw new Error("The project detail page is missing its content container.");
  }

  document.title = `${project.title} — Catherine Parelli`;
  const heading = makeElement("header", "detail-header");
  appendTags(heading, project.categories, "category-list");
  heading.append(makeElement("h1", "", project.title));
  if (typeof project.date === "string" && project.date.trim()) {
    heading.append(makeElement("p", "detail-meta", project.date));
  }
  if (typeof project.affiliation === "string" && project.affiliation.trim()) {
    heading.append(makeElement("p", "detail-meta", project.affiliation));
  }
  if (typeof project.summary === "string" && project.summary.trim()) {
    heading.append(makeElement("p", "detail-lead", project.summary));
  }
  article.append(heading);

  if (typeof project.image === "string" && project.image.trim()) {
    const image = makeElement("img", "detail-cover");
    image.src = project.image;
    image.alt = typeof project.imageAlt === "string" ? project.imageAlt : "";
    article.append(image);
  }

  const overview = makeElement("div", "detail-overview");
  appendParagraphSection(overview, "Overview", project.overview);
  appendParagraphSection(overview, "Objective", project.objective);
  appendDetailSection(overview, "Individual contributions", project.contributions);
  appendDetailSection(overview, "Methods & approach", project.methods);
  appendParagraphSection(overview, "Results & outcomes", project.results);
  appendDetailSection(overview, "Technical skills", [
    ...(project.technicalSkills || []),
    ...(project.technologies || []),
  ]);
  if (overview.childElementCount > 0) {
    article.append(overview);
  }

  appendGallery(article, project.images);
  appendResources(article, project.resources);
  article.hidden = false;
}

function showLoadError(message) {
  if (projectMessage) {
    projectMessage.textContent = message;
    projectMessage.hidden = false;
  }
}

async function loadProjects() {
  const response = await fetch("projects_seed.json");
  if (!response.ok) {
    throw new Error(`Could not load projects (HTTP ${response.status}).`);
  }
  const projects = await response.json();
  if (!Array.isArray(projects)) {
    throw new Error("The project data must be a JSON array.");
  }
  return projects.filter((project) =>
    project
    && (typeof project.id === "string" || Number.isInteger(project.id))
    && typeof project.title === "string"
    && typeof project.summary === "string");
}

async function init() {
  try {
    const projects = await loadProjects();
    if (document.body.dataset.page === "project") {
      const projectId = new URLSearchParams(window.location.search).get("id");
      const project = projects.find((item) => String(item.id) === projectId);
      if (!project) {
        showLoadError("This project could not be found. Please return to the project gallery.");
        return;
      }
      renderProjectDetail(project);
      if (projectMessage) {
        projectMessage.hidden = true;
      }
      return;
    }

    initProjectGallery(projects);
    if (projectMessage) {
      projectMessage.hidden = true;
    }
  } catch (error) {
    showLoadError("Projects couldn’t be loaded. Please try again later.");
    console.error("Unable to load portfolio projects.", error);
  }
}

init();
