const toggleButton = document.querySelector("#toggle");
const detailsSection = document.querySelector("#details");
const themeButton = document.querySelector("#theme-toggle");
const statusEl = document.querySelector("#status");
const contentEl = document.querySelector("#content");

if (toggleButton && detailsSection) {
  toggleButton.addEventListener("click", () => {
    const isHidden = detailsSection.hidden;
    detailsSection.hidden = !isHidden;
    toggleButton.setAttribute("aria-expanded", String(isHidden));
    toggleButton.textContent = isHidden
      ? "Ukryj dodatkowe informacje"
      : "Pokaż dodatkowe informacje";
  });
}

if (themeButton) {
  themeButton.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-theme");
    themeButton.setAttribute("aria-pressed", String(isDark));
    themeButton.textContent = isDark ? "Motyw ciemny 🌙" : "Motyw jasny ☀️";
  });
}

function renderHeader(data) {
  const nameEl = document.querySelector("#cv-name");
  const phoneEl = document.querySelector("#cv-phone");
  const emailEl = document.querySelector("#cv-email");

  if (data.name && nameEl) {
    nameEl.textContent = data.name;
    document.title = `CV - ${data.name}`;
  }

  if (data.phone && phoneEl) {
    phoneEl.textContent = data.phone;
    phoneEl.href = `tel:${data.phone.replace(/\s+/g, "")}`;
  }

  if (data.email && emailEl) {
    emailEl.textContent = data.email;
    emailEl.href = `mailto:${data.email}`;
  }
}

function renderDetails(details) {
  const detailsTitle = document.querySelector("#details-title");
  const detailsList = document.querySelector("#details-list");

  if (!details || !detailsList) return;

  if (details.title && detailsTitle) {
    detailsTitle.textContent = details.title;
  }

  detailsList.replaceChildren();
  for (const itemText of details.items || []) {
    const li = document.createElement("li");
    li.textContent = itemText;
    detailsList.append(li);
  }
}

function renderSections(sections) {
  if (!contentEl) return;
  contentEl.replaceChildren();

  for (const part of sections || []) {
    const section = document.createElement("section");
    if (part.id) {
      section.id = part.id;
    }

    const heading = document.createElement("h2");
    heading.textContent = part.title;
    section.append(heading);

    if (part.type === "link") {
      const p = document.createElement("p");
      p.append(document.createTextNode(part.textBefore || ""));

      const link = document.createElement("a");
      link.href = part.linkUrl || "#";
      link.textContent = part.linkText || part.linkUrl || "Link";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      p.append(link);

      section.append(p);
    } else {
      const listTag = part.type === "ol" ? "ol" : "ul";
      const list = document.createElement(listTag);

      if (part.isSkills) {
        list.classList.add("skills");
      }

      for (const itemText of part.items || []) {
        const li = document.createElement("li");
        li.textContent = itemText;
        list.append(li);
      }

      section.append(list);
    }

    contentEl.append(section);
  }
}

async function loadCV() {
  if (statusEl) {
    statusEl.hidden = false;
    statusEl.classList.remove("error");
    statusEl.textContent = "Ładowanie danych CV...";
  }

  try {
    const response = await fetch("./cv.json");
    if (!response.ok) {
      throw new Error(`Błąd HTTP: ${response.status}`);
    }

    const data = await response.json();
    renderHeader(data);
    renderDetails(data.details);
    renderSections(data.sections);

    if (statusEl) {
      statusEl.hidden = true;
    }
  } catch (error) {
    console.error("Nie udało się pobrać cv.json:", error);
    if (statusEl) {
      statusEl.hidden = false;
      statusEl.classList.add("error");
      statusEl.textContent =
        "Nie udało się wczytać danych CV (cv.json). Uruchom stronę przez serwer HTTP i sprawdź poprawność pliku JSON.";
    }
  }
}

loadCV();
