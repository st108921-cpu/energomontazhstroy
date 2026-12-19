// Мобильное меню
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {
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
}

// Отправка заявок через Formspree
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

if (contactForm && formNote) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    formNote.textContent = "Отправляем заявку...";
    formNote.style.color = "#19385e";

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: new FormData(contactForm),
        headers: {
          Accept: "application/json"
        }
      });

      const result = await response.json();

      if (response.ok && result.ok) {
        formNote.textContent =
          "Спасибо! Ваша заявка успешно отправлена.";
        formNote.style.color = "green";

        contactForm.reset();
      } else {
        formNote.textContent =
          "Не удалось отправить заявку. Попробуйте ещё раз.";
        formNote.style.color = "red";
      }
    } catch (error) {
      formNote.textContent =
        "Ошибка соединения. Проверьте интернет и попробуйте снова.";
      formNote.style.color = "red";
    }
  });
}

// Загрузка услуг из JSON-файла
async function loadServices() {
  const servicesContainer = document.getElementById("servicesList");

  // Если на странице нет блока для услуг, ничего не делаем
  if (!servicesContainer) return;

  try {
    const response = await fetch("services.json");

    if (!response.ok) {
      throw new Error("Не удалось загрузить услуги");
    }

    const services = await response.json();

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
    servicesContainer.innerHTML =
      "<p>Не удалось загрузить услуги. Попробуйте обновить страницу.</p>";
  }
}

loadServices();