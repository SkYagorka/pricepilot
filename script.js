
/* ==========================
   PRICEPILOT — JAVASCRIPT
========================== */

// Находим кнопку создания прайса
const createButton = document.getElementById("createButton");

// Обработка нажатия
if (createButton) {
    createButton.addEventListener("click", function () {
        alert(
            "Добро пожаловать в PricePilot!\n\n" +
            "Редактор прайсов появится в следующем обновлении."
        );
    });
}


// Плавная прокрутка к разделам
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
        const targetId = this.getAttribute("href");

        if (targetId === "#") return;

        const target = document.querySelector(targetId);

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});


// Добавляем год автоматически
const footerText = document.querySelector(".footer-content p");

if (footerText) {
    footerText.textContent =
        `© ${new Date().getFullYear()} PricePilot. Все права защищены.`;
}


// Проверяем загрузку проекта
console.log("PricePilot успешно загружен!");
