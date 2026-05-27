let allProjectsData = [
  { id: 1, title: "Calculator", technologies: "HTML" },
  { id: 2, title: "non-govermental organisation", technologies: "HTML,CSS" },
  { id: 3, title: "Calculator program", technologies: "Javascript" },
  { id: 4, title: "Todo list", technologies: "HTML,CSS,Javascript" },
  { id: 5, title: "Array and object manipulator", technologies: "Javascript" },
];

let allSkillsData = [
  { id: 1, name: "HTML", years: 0, iconSrc: "ProjectImages/HTML5.png" },
  { id: 2, name: "CSS", years: 0, iconSrc: "ProjectImages/css.png" },
  {
    id: 3,
    name: "JavaScript",
    years: 0,
    iconSrc: "ProjectImages/Javascript.png",
  },
  {
    id: 4,
    name: "VSCode",
    years: 0,
    iconSrc: "ProjectImages/Visual Studio Code.png",
  },
  {
    id: 5,
    name: "Chrome",
    years: 0,
    iconSrc: "ProjectImages/Google Chrome.png",
  },
];

let allMessages = [];
let isSkillsEditMode = false;

const ALL_POSSIBLE_SKILLS = [
  { name: "HTML", iconSrc: "ProjectImages/HTML5.png" },
  { name: "CSS", iconSrc: "ProjectImages/css.png" },
  { name: "JavaScript", iconSrc: "ProjectImages/Javascript.png" },
  { name: "VSCode", iconSrc: "ProjectImages/Visual Studio Code.png" },
  { name: "Chrome", iconSrc: "ProjectImages/Google Chrome.png" },
  { name: "Figma", iconSrc: "ProjectImages/Figma.png" },
  { name: "Git", iconSrc: "ProjectImages/Git.png" },
  { name: "GitHub", iconSrc: "ProjectImages/GitHub.png" },
];

function debounce(func, delay = 250) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

document.addEventListener("DOMContentLoaded", () => {
  const mainContainer = document.getElementById("main-content");
  const pageTitleElement = document.getElementById("page-title");
  const pageSubtitleElement = document.getElementById("page-subtitle");

  // DRY: single factory for hero image section used in Home and About
  function createHeroImageSection() {
    const section = document.createElement("section");
    section.className = "hero-image-container";
    section.innerHTML = `
      <picture>
        <source media="(max-width: 768px)" srcset="ProjectImages/homemobile.png">
        <img src="ProjectImages/imgHome.png" alt="Paweł Bunalski - Profile Picture" class="hero-image">
      </picture>
    `;
    return section;
  }

  function insertDynamicImages() {
    const headerLogoContainer = document.getElementById("header-logo");
    if (headerLogoContainer) {
      headerLogoContainer.innerHTML = `<img src="ProjectImages/Logo.png" alt="MyPortfolio Logo" class="logo-image">`;
    }
  }

  const pageHeaders = {
    home: { title: "PAWEŁ BUNALSKI", subtitle: "WEB-DESIGNER" },
    projects: { title: "MY PROJECTS", subtitle: null },
    about: { title: "ABOUT ME", subtitle: "it's me, Paweł!" },
    contact: { title: "CONTACT ME", subtitle: "SAY HELLO TO ME" },
    message: {
      title: "MESSAGES",
      subtitle: "MESSAGE FROM THE <span>INTERESTED PERSON</span>",
    },
  };

  const routes = {
    home: renderHomePage,
    about: renderAboutPage,
    projects: renderProjectsPage,
    contact: renderContactPage,
    message: renderMessagePage,
  };

  function updatePageHeader(pageId) {
    const headerData = pageHeaders[pageId] || pageHeaders["home"];

    if (pageTitleElement) pageTitleElement.textContent = headerData.title || "";
    if (pageSubtitleElement) pageSubtitleElement.innerHTML = headerData.subtitle || "";

    // Keep previous behavior: remove existing mobile subtitles (if any)
    document.querySelectorAll(".mobile-subtitle").forEach((el) => el.remove());

    // Toggle logo display based on width (preserve original logic)
    const logoContainer = document.querySelector("header .logo-container");
    const logoImage = logoContainer ? logoContainer.querySelector(".logo-image") : null;
    if (logoImage) {
      logoImage.style.display = window.innerWidth <= 768 ? "none" : "block";
    }
  }

  function navigateTo(pageId) {
    const renderFunction = routes[pageId];
    updatePageHeader(pageId);

    const allNavLinks = document.querySelectorAll(".main-nav a, .footer-nav a");
    allNavLinks.forEach((link) => {
      link.classList.remove("active-link");
      if (link.getAttribute("href") === `#${pageId}`) {
        link.classList.add("active-link");
      }
    });

    mainContainer.innerHTML = "";
    if (renderFunction) {
      renderFunction(mainContainer);
    } else {
      console.error(`Render function not found for page: ${pageId}`);
      renderHomePage(mainContainer);
    }
  }

  function renderHomePage(container) {
    // Use DRY factory for hero image
    container.appendChild(createHeroImageSection());

    const aboutSection = document.createElement("section");
    const aboutWrapper = document.createElement("div");
    aboutWrapper.className = "content-wrapper home-about-section";
    aboutWrapper.innerHTML = `
        <h3>About me</h3>
        <p>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum.</p>
    `;
    aboutSection.appendChild(aboutWrapper);
    container.appendChild(aboutSection);

    const skillsSection = document.createElement("section");
    skillsSection.id = "skills";
    const skillsWrapper = document.createElement("div");
    skillsWrapper.className = "content-wrapper";
    const skillsHeaderContainer = document.createElement("div");
    skillsHeaderContainer.style.display = "flex";
    skillsHeaderContainer.style.alignItems = "center";
    const skillsHeader = document.createElement("h2");
    skillsHeader.textContent = "My Skills";
    skillsHeader.addEventListener("contextmenu", showSkillsContextMenu);
    const saveButton = document.createElement("button");
    saveButton.id = "save-skills-btn";
    saveButton.textContent = "Zapisz zmiany";
    saveButton.addEventListener("click", exitSkillsEditMode);
    skillsHeaderContainer.appendChild(skillsHeader);
    skillsHeaderContainer.appendChild(saveButton);
    skillsWrapper.appendChild(skillsHeaderContainer);
    const skillsGrid = document.createElement("div");
    skillsGrid.className = "skills-grid";
    skillsGrid.addEventListener("click", handleSkillGridClick);
    skillsWrapper.appendChild(skillsGrid);
    skillsSection.appendChild(skillsWrapper);
    container.appendChild(skillsSection);
    displayAllSkills(skillsGrid);

    if (allProjectsData.length > 0) {
      const projectsPreviewSection = document.createElement("section");
      projectsPreviewSection.id = "projects-preview";
      container.appendChild(projectsPreviewSection);
      renderProjectsPreview(projectsPreviewSection);
    }
  }

  function renderProjectsPreview(sectionContainer) {
    sectionContainer.innerHTML = "";

    const projectsHeader = document.createElement("h2");
    projectsHeader.textContent = "My Latest Projects";
    const projectsWrapper = document.createElement("div");
    projectsWrapper.className = "content-wrapper";
    projectsWrapper.appendChild(projectsHeader);
    const projectsContainer = document.createElement("div");
    projectsContainer.className = "projects-container";
    const projectsSlider = document.createElement("div");
    projectsSlider.className = "projects-slider";

    allProjectsData.forEach((project) => {
      const card = document.createElement("div");
      card.className = "project-card";
      card.style.backgroundImage = `url('ProjectImages/imgProjects.jpg')`;
      const technologiesList = project.technologies
        .split(",")
        .map((tech) => `<li>${tech.trim()}</li>`)
        .join("");
      card.innerHTML = `<h3>${project.title}</h3><ul class="tech-list">${technologiesList}</ul>`;
      projectsSlider.appendChild(card);
    });

    projectsContainer.appendChild(projectsSlider);
    sectionContainer.appendChild(projectsWrapper);
    sectionContainer.appendChild(projectsContainer);

    if (allProjectsData.length > 3) {
      const controls = document.createElement("div");
      controls.className = "projects-controls";
      sectionContainer.appendChild(controls);

      let isSliding = false;
      const animationTime = 500;

      const isMobile = window.matchMedia("(max-width: 768px)").matches;

      if (isMobile) {
        const upBtn = document.createElement("button");
        upBtn.textContent = "↑";
        const downBtn = document.createElement("button");
        downBtn.textContent = "↓";
        controls.appendChild(upBtn);
        controls.appendChild(downBtn);

        const getCardHeight = () => {
          const firstCard = projectsSlider.children[0];
          if (!firstCard) return 0;

          const sliderStyle = getComputedStyle(projectsSlider);
          const gap = parseFloat(sliderStyle.gap) || 0;
          return firstCard.offsetHeight + gap;
        };

        downBtn.addEventListener("click", () => {
          if (isSliding) return;
          isSliding = true;
          const cardHeight = getCardHeight();
          projectsSlider.style.transition = `transform ${animationTime}ms ease-in-out`;
          projectsSlider.style.transform = `translateY(-${cardHeight}px)`;
          setTimeout(() => {
            projectsSlider.appendChild(projectsSlider.children[0]);
            projectsSlider.style.transition = "none";
            projectsSlider.style.transform = "translateY(0)";
            isSliding = false;
          }, animationTime);
        });

        upBtn.addEventListener("click", () => {
          if (isSliding) return;
          isSliding = true;
          const cardHeight = getCardHeight();
          const lastCard = projectsSlider.lastElementChild;
          projectsSlider.insertBefore(lastCard, projectsSlider.firstElementChild);
          projectsSlider.style.transition = "none";
          projectsSlider.style.transform = `translateY(-${cardHeight}px)`;
          setTimeout(() => {
            projectsSlider.style.transition = `transform ${animationTime}ms ease-in-out`;
            projectsSlider.style.transform = "translateY(0)";
          }, 10);
          setTimeout(() => {
            isSliding = false;
          }, animationTime);
        });
      } else {
        const prevBtn = document.createElement("button");
        prevBtn.textContent = "←";
        const nextBtn = document.createElement("button");
        nextBtn.textContent = "→";
        controls.appendChild(prevBtn);
        controls.appendChild(nextBtn);

        const getCardWidth = () => {
          const firstCard = projectsSlider.children[0];
          if (!firstCard) return 0;
          const sliderStyle = getComputedStyle(projectsSlider);
          const gap = parseFloat(sliderStyle.gap) || 0;
          return firstCard.offsetWidth + gap;
        };

        nextBtn.addEventListener("click", () => {
          if (isSliding) return;
          isSliding = true;
          const cardWidth = getCardWidth();
          projectsSlider.style.transition = `transform ${animationTime}ms ease-in-out`;
          projectsSlider.style.transform = `translateX(-${cardWidth}px)`;
          setTimeout(() => {
            projectsSlider.appendChild(projectsSlider.children[0]);
            projectsSlider.style.transition = "none";
            projectsSlider.style.transform = "translateX(0)";
            isSliding = false;
          }, animationTime);
        });

        prevBtn.addEventListener("click", () => {
          if (isSliding) return;
          isSliding = true;
          const cardWidth = getCardWidth();
          const lastCard = projectsSlider.lastElementChild;
          projectsSlider.insertBefore(lastCard, projectsSlider.firstElementChild);
          projectsSlider.style.transition = "none";
          projectsSlider.style.transform = `translateX(-${cardWidth}px)`;
          setTimeout(() => {
            projectsSlider.style.transition = `transform ${animationTime}ms ease-in-out`;
            projectsSlider.style.transform = "translateX(0)";
          }, 10);
          setTimeout(() => {
            isSliding = false;
          }, animationTime);
        });
      }
    }
  }

  function renderAboutPage(container) {
    // Use the same hero image section as Home (DRY)
    container.appendChild(createHeroImageSection());

    const aboutWrapper = document.createElement("div");
    aboutWrapper.className = "about-container";

    const backgroundSection = document.createElement("section");
    const backgroundHeader = document.createElement("h2");
    backgroundHeader.textContent = "My background";
    const backgroundText = document.createElement("p");
    backgroundText.innerHTML = `
      Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. 


      Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. 


      At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. 


      At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. 


      Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat, vel illum dolore eu feugiat nulla
    `;
    backgroundSection.appendChild(backgroundHeader);
    backgroundSection.appendChild(backgroundText);

    const hobbiesSection = document.createElement("section");
    const hobbiesHeader = document.createElement("h2");
    hobbiesHeader.textContent = "My Hobbies and Interests";
    const hobbiesText = document.createElement("p");
    hobbiesText.innerHTML = `
      Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. 


      At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.
      Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. 


      Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat, vel illum dolore eu feugiat nulla
    `;
    hobbiesSection.appendChild(hobbiesHeader);
    hobbiesSection.appendChild(hobbiesText);

    const contactButton = document.createElement("button");
    contactButton.className = "about-contact-btn";
    contactButton.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M5 12h14"></path>
        <path d="M12 5l7 7-7 7"></path>
      </svg>
      <span>Contact Me</span>
    `;
    contactButton.addEventListener("click", () => navigateTo("contact"));

    aboutWrapper.appendChild(backgroundSection);
    aboutWrapper.appendChild(hobbiesSection);
    aboutWrapper.appendChild(contactButton);
    container.appendChild(aboutWrapper);
  }

  function renderProjectsPage(container) {
    const projectsLayout = document.createElement("div");
    projectsLayout.className = "projects-layout";

    const addProjectBtn = document.createElement("button");
    addProjectBtn.className = "add-project-btn";
    addProjectBtn.innerHTML = `
        <svg viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8.5 1V16" stroke-width="2" stroke-linecap="round"/>
            <path d="M16 8.5L1 8.5" stroke-width="2" stroke-linecap="round"/>
        </svg>
        <span>Add project</span>
    `;

    const projectsGrid = document.createElement("div");
    projectsGrid.id = "projects-grid";
    projectsGrid.className = "projects-grid-full";

    projectsLayout.appendChild(addProjectBtn);
    projectsLayout.appendChild(projectsGrid);

    container.appendChild(projectsLayout);

    addProjectBtn.addEventListener("click", showAddProjectModal);
    projectsGrid.addEventListener("click", (event) => {
      const deleteButton = event.target.closest(".delete-btn");
      if (deleteButton) {
        const projectId = parseInt(deleteButton.dataset.projectId, 10);
        allProjectsData = allProjectsData.filter((p) => p.id !== projectId);
        displayAllProjects();
      }
    });
    displayAllProjects();
  }

  function renderContactPage(container) {
    const wrapper = document.createElement("div");
    wrapper.className = "contact-page-wrapper";

    const title = document.createElement("h2");
    title.textContent = "Contact me";

    const form = document.createElement("form");
    form.id = "contact-form";
    form.className = "contact-form";
    form.noValidate = true;
    form.innerHTML = `
      <div class="form-row">
        <div class="form-control">
          <label for="contactName">Name</label>
          <input type="text" id="contactName" placeholder="Your Name." required />
        </div>
        <div class="form-control">
          <label for="contactEmail">Email</label>
          <input type="email" id="contactEmail" placeholder="email@example.com" required />
        </div>
      </div>
      <div class="form-control">
        <label for="contactMessage">Message</label>
        <textarea id="contactMessage" placeholder="Hello, my name is..." required></textarea>
      </div>
      <button type="submit">
        <span>Send Message</span>
      </button>
    `;

    wrapper.appendChild(title);
    wrapper.appendChild(form);
    container.appendChild(wrapper);

    const nameInput = document.getElementById("contactName");
    const emailInput = document.getElementById("contactEmail");
    const messageInput = document.getElementById("contactMessage");
    const clearError = (input) => {
      input.classList.remove("input-error");
      const errorSpan = input.parentElement.querySelector(".error-message");
      if (errorSpan) errorSpan.remove();
    };
    const displayError = (input, message) => {
      clearError(input);
      input.classList.add("input-error");
      const errorSpan = document.createElement("span");
      errorSpan.className = "error-message";
      errorSpan.textContent = message;
      input.parentElement.appendChild(errorSpan);
    };
    const showSuccessMessage = () => {
      const existingMsg = container.querySelector(".success-message");
      if (existingMsg) existingMsg.remove();
      const successMessage = document.createElement("p");
      successMessage.className = "success-message";
      successMessage.textContent = "Your message has been sent successfully!";
      container.insertBefore(successMessage, wrapper);
    };
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const isNameValid = nameInput.value.trim().length >= 3;
      const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        emailInput.value.trim()
      );
      const isMessageValid = messageInput.value.trim().length > 0;

      if (!isNameValid)
        displayError(nameInput, "Name must be at least 3 characters long.");
      else clearError(nameInput);
      if (!isEmailValid)
        displayError(emailInput, "Please enter a valid email address.");
      else clearError(emailInput);
      if (!isMessageValid)
        displayError(messageInput, "Message cannot be empty.");
      else clearError(messageInput);

      if (isNameValid && isEmailValid && isMessageValid) {
        allMessages.push({
          name: nameInput.value.trim(),
          email: emailInput.value.trim(),
          message: messageInput.value.trim(),
        });
        showSuccessMessage();
        form.reset();
      }
    });
  }

  function renderMessagePage(container) {
    if (allMessages.length === 0) {
      container.innerHTML += '<p class="empty-message">You have no new messages.</p>';
    } else {
      const messagesLayout = document.createElement("div");
      messagesLayout.className = "messages-layout";

      allMessages.forEach((msg) => {
        const card = document.createElement("div");
        card.className = "message-item";

        card.innerHTML = `
          <p><strong>Name:</strong>${msg.name}</p>
          <p><strong>Email:</strong>${msg.email}</p>
          <p><strong>Message:</strong>${msg.message}</p>
        `;
        messagesLayout.appendChild(card);
      });
      container.appendChild(messagesLayout);
    }
  }

  function showSkillsContextMenu(event) {
    event.preventDefault();
    closeContextMenu();
    const menu = document.createElement("div");
    menu.id = "skills-context-menu";
    menu.style.top = `${event.pageY}px`;
    menu.style.left = `${event.pageX}px`;
    menu.innerHTML = `<button id="add-skill-btn">Add Skill</button><button id="edit-skill-btn">Edit Skills</button>`;
    document.body.appendChild(menu);
    document.getElementById("add-skill-btn").addEventListener("click", showAddSkillModal);
    document.getElementById("edit-skill-btn").addEventListener("click", enterSkillsEditMode);
    setTimeout(() => window.addEventListener("click", closeContextMenu, { once: true }), 0);
  }

  function closeContextMenu() {
    document.getElementById("skills-context-menu")?.remove();
  }

  function showAddSkillModal() {
    closeContextMenu();
    const modalOverlay = document.createElement("div");
    modalOverlay.className = "modal-overlay";

    document.querySelector("header").classList.add("blur-background");
    document.querySelector("main").classList.add("blur-background");
    document.querySelector("footer").classList.add("blur-background");

    const optionsHTML = ALL_POSSIBLE_SKILLS.map((s) => `<option value="${s.name}">${s.name}</option>`).join("");

    let dotsHTML = "";
    for (let i = 1; i <= 5; i++) {
      dotsHTML += `<span class="dot" data-year="${i}"></span>`;
    }

    modalOverlay.innerHTML = `
      <div class="modal-content">
        <button class="close-btn" title="Close">×</button>
        <form id="add-skill-form">
          <h2>Add New Skill</h2>
          <div class="form-control">
            <label for="skillName">Skill</label>
            <select id="skillName">${optionsHTML}</select>
          </div>
          <div class="form-control">
            <label>Experience</label>
            <div class="modal-dots-container">${dotsHTML}</div>
          </div>
          <div class="modal-button-container">
            <button type="button" id="add-skill-start-btn">Add to Start</button>
            <button type="button" id="add-skill-end-btn">Add to End</button>
          </div>
        </form>
      </div>`;
    document.body.appendChild(modalOverlay);

    let selectedYears = 0;
    const dotsContainer = modalOverlay.querySelector(".modal-dots-container");

    dotsContainer.addEventListener("click", (event) => {
      if (event.target.classList.contains("dot")) {
        const yearValue = parseInt(event.target.dataset.year, 10);
        selectedYears = selectedYears === yearValue ? 0 : yearValue;

        dotsContainer.querySelectorAll(".dot").forEach((dot, index) => {
          dot.classList.toggle("filled", index + 1 <= selectedYears);
        });
      }
    });

    const handleAddSkill = (addToStart) => {
      const skillName = document.getElementById("skillName").value;
      const skillTemplate = ALL_POSSIBLE_SKILLS.find((s) => s.name === skillName);
      if (skillTemplate) {
        const newSkill = {
          ...skillTemplate,
          years: selectedYears,
          id: Date.now(),
        };
        if (addToStart) {
          allSkillsData.unshift(newSkill);
        } else {
          allSkillsData.push(newSkill);
        }
        displayAllSkills(document.querySelector(".skills-grid"));
        closeModal();
      }
    };

    document.getElementById("add-skill-start-btn").addEventListener("click", () => handleAddSkill(true));
    document.getElementById("add-skill-end-btn").addEventListener("click", () => handleAddSkill(false));
    modalOverlay.querySelector(".close-btn").addEventListener("click", closeModal);
  }

  function enterSkillsEditMode() {
    isSkillsEditMode = true;
    document.getElementById("save-skills-btn").style.display = "inline-block";
    displayAllSkills(document.querySelector(".skills-grid"));
    closeContextMenu();
  }

  function exitSkillsEditMode() {
    isSkillsEditMode = false;
    document.getElementById("save-skills-btn").style.display = "none";
    displayAllSkills(document.querySelector(".skills-grid"));
  }

  function handleSkillGridClick(event) {
    const card = event.target.closest(".skill-card");
    if (!card) return;
    const skillId = parseInt(card.dataset.skillId, 10);

    if (isSkillsEditMode && event.target.classList.contains("dot")) {
      const newYears = parseInt(event.target.dataset.year, 10);
      const skillToUpdate = allSkillsData.find((s) => s.id === skillId);
      if (skillToUpdate) {
        skillToUpdate.years = skillToUpdate.years === newYears ? 0 : newYears;
        displayAllSkills(document.querySelector(".skills-grid"));
      }
      return;
    }

    if (event.target.classList.contains("delete-skill-btn")) {
      if (confirm(`Are you sure you want to delete this skill?`)) {
        allSkillsData = allSkillsData.filter((s) => s.id !== skillId);
        displayAllSkills(document.querySelector(".skills-grid"));
      }
      return;
    }
  }
function displayAllSkills(gridContainer) {
    if (!gridContainer) return;
    gridContainer.innerHTML = "";
    allSkillsData.forEach((skill) => {
      const card = document.createElement("div");
      card.className = "skill-card";
      card.dataset.skillId = skill.id;
      if (isSkillsEditMode) card.classList.add("editable");

      const iconContainer = document.createElement("div");
      iconContainer.className = "skill-icon";
      iconContainer.innerHTML = `<img src="${skill.iconSrc}" alt="${skill.name} icon">`;
      card.appendChild(iconContainer);

      const detailsContainer = document.createElement("div");
      detailsContainer.className = "skill-details";
      const name = document.createElement("h3");
      name.textContent = skill.name;
      detailsContainer.appendChild(name);

      const dotsContainer = document.createElement("div");
      dotsContainer.className = "dots-container";
      for (let i = 1; i <= 5; i++) {
        const dot = document.createElement("span");
        dot.className = i <= skill.years ? "dot filled" : "dot";
        dot.dataset.year = i;
        dotsContainer.appendChild(dot);
      }
      detailsContainer.appendChild(dotsContainer);

      const yearsText = document.createElement("p");
      yearsText.className = "years-text";

      if (skill.years === 0) {
        yearsText.textContent = "Non";
      } else if (skill.years === 1) {
        yearsText.textContent = "1 year";
      } else {
        yearsText.textContent = `${skill.years} years`;
      }

      detailsContainer.appendChild(yearsText);
      card.appendChild(detailsContainer);

      if (isSkillsEditMode) {
        const controls = document.createElement("div");
        controls.className = "skill-card-controls";
        controls.innerHTML = `<button class="delete-skill-btn" title="Delete Skill">×</button>`;
        card.appendChild(controls);
      }
      gridContainer.appendChild(card);
    });
  }
function showAddProjectModal() {
    const modalOverlay = document.createElement("div");
    modalOverlay.className = "modal-overlay";

    document.querySelector("header").classList.add("blur-background");
    document.querySelector("main").classList.add("blur-background");
    document.querySelector("footer").classList.add("blur-background");

    modalOverlay.innerHTML = `
      <div class="modal-content">
        <button class="close-btn" title="Close">×</button>
        <form id="add-project-form" novalidate>
          <div class="form-control">
            <label for="projTitle">Project Title</label>
            <input type="text" id="projTitle" placeholder="project title" required />
          </div>
          <div class="form-control">
            <label for="projTech">Technologies</label>
            <input type="text" id="projTech" placeholder="HTML,CSS,Javascript" required />
          </div>
          <button type="submit">
            <svg viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.5 1V16" stroke-width="2" stroke-linecap="round"/>
                <path d="M16 8.5L1 8.5" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <span>Add project</span>
          </button>
        </form>
      </div>`;
    document.body.appendChild(modalOverlay);
    const form = document.getElementById("add-project-form");
    const titleInput = document.getElementById("projTitle");
    const techInput = document.getElementById("projTech");
    titleInput.focus();
    const clearError = (input) => {
      input.classList.remove("input-error");
      const errorSpan = input.parentElement.querySelector(".error-message");
      if (errorSpan) errorSpan.remove();
    };
    const displayError = (input, message) => {
      clearError(input);
      input.classList.add("input-error");
      const errorSpan = document.createElement("span");
      errorSpan.className = "error-message";
      errorSpan.textContent = message;
      input.parentElement.appendChild(errorSpan);
    };
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const isTitleValid =
        titleInput.value.trim().length >= 3 &&
        titleInput.value.trim().length <= 30;
      const isTechValid = techInput.value.trim().length > 0;
      if (!isTitleValid)
        displayError(titleInput, "Title must be between 3 and 30 characters.");
      else clearError(titleInput);
      if (!isTechValid)
        displayError(techInput, "Please add some technologies.");
      else clearError(techInput);
      if (isTitleValid && isTechValid) {
        allProjectsData.push({
          id: Date.now(),
          title: titleInput.value.trim(),
          technologies: techInput.value.trim(),
        });
        navigateTo("projects");
        closeModal();
      }
    });
    modalOverlay.querySelector(".close-btn").addEventListener("click", closeModal);
  }

  function closeModal() {
    document.querySelector("header").classList.remove("blur-background");
    document.querySelector("main").classList.remove("blur-background");
    document.querySelector("footer").classList.remove("blur-background");
    document.querySelector(".modal-overlay")?.remove();
  }

  function displayAllProjects() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;
    if (allProjectsData.length === 0) {
      grid.innerHTML = '<p class="empty-message">There are no projects to display</p>';
    } else {
      grid.innerHTML = "";
      allProjectsData.forEach((project) => {
        const card = document.createElement("div");
        card.className = "project-card-full";

        card.style.backgroundImage = `url('ProjectImages/imgProjects.jpg')`;

        const technologiesList = project.technologies
          .split(",")
          .map((tech) => `<li>${tech.trim()}</li>`)
          .join("");

        card.innerHTML = `
          <h3>${project.title}</h3>
          <ul class="tech-list">${technologiesList}</ul>
          <button class="delete-btn" data-project-id="${project.id}" title="Delete Project">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
            </svg>
          </button>
        `;
        grid.appendChild(card);
      });
    }
  }

    function setupMobileMenu() {
    const header = document.querySelector("header");
    const mainNav = document.querySelector(".main-nav");
    if (!header || !mainNav) return;

    const hamburgerBtn = document.createElement("button");
    hamburgerBtn.className = "hamburger-menu";
    hamburgerBtn.innerHTML = `<span></span><span></span><span></span>`;
    header.appendChild(hamburgerBtn);

    hamburgerBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      mainNav.classList.toggle("mobile-nav-open");
      hamburgerBtn.classList.toggle("active");
    });

    mainNav.addEventListener("click", (event) => {
      if (event.target.tagName === "A") {
        mainNav.classList.remove("mobile-nav-open");
        hamburgerBtn.classList.remove("active");
      }
    });
  }

  insertDynamicImages();
  setupMobileMenu();

  document.querySelectorAll("nav a").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      navigateTo(link.getAttribute("href").substring(1));
    });
  });

  window.addEventListener(
    "resize",
    debounce(() => {
      const currentPage = window.location.hash.substring(1) || "home";
      updatePageHeader(currentPage);

      if (currentPage === "home") {
        const projectsPreviewSection = document.getElementById("projects-preview");
        if (projectsPreviewSection) {
          renderProjectsPreview(projectsPreviewSection);
        }
      }
    }, 250)
  );
  const initialPage = window.location.hash.substring(1) || "home";
  navigateTo(initialPage);
});