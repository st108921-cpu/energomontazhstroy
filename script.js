// Мобильное меню
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Закрытие меню после выбора раздела
navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Демонстрационная обработка формы
const contactForm = document.getElementById("contactForm");
// Загрузка услуг из JSON-файла
async function loadServices() {
  try {
    const response = await fetch("services.json");

    if (!response.ok) {
      throw new Error("Не удалось загрузить услуги");
    }

    const services = await response.json();

    const servicesContainer = document.querySelector(".services-grid");

    servicesContainer.innerHTML = services.map((service) => `
      <article class="service-card">
        <img src="${service.image}" alt="${service.title}">
        <div class="service-content">
          <h3>${service.title}</h3>
          <p>${service.description}</p>
        </div>
      </article>
    `).join("");

  } catch (error) {
    console.error("Ошибка загрузки услуг:", error);
  }
}

loadServices();
const formNote = document.getElementById("formNote");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  formNote.textContent =
    "Форма заполнена. Это демонстрация: данные пока не отправляются на сервер.";

  formNote.style.color = "#19385e";
});