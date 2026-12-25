
/* ==========================
   PRICEPILOT — PRICE BUILDER
========================== */

const STORAGE_KEY = "pricepilot_business_v1";

const businessName = document.getElementById("businessName");
const businessDescription = document.getElementById("businessDescription");
const businessPhone = document.getElementById("businessPhone");

const servicesContainer = document.getElementById("servicesContainer");
const previewServices = document.getElementById("previewServices");

const addServiceButton = document.getElementById("addServiceButton");
const savePriceButton = document.getElementById("savePriceButton");
const clearPriceButton = document.getElementById("clearPriceButton");

const editorMessage = document.getElementById("editorMessage");
const serviceCount = document.getElementById("serviceCount");

let services = [];

// Создание элемента услуги
function createService(name = "", price = "") {
    const item = document.createElement("div");
    item.className = "service-editor-item";

    const grid = document.createElement("div");
    grid.className = "service-editor-grid";

    const nameInput = document.createElement("input");
    nameInput.className = "service-input service-name";
    nameInput.placeholder = "Название услуги";
    nameInput.maxLength = 80;
    nameInput.value = name;

    const priceInput = document.createElement("input");
    priceInput.className = "service-input service-price";
    priceInput.type = "number";
    priceInput.placeholder = "Цена";
    priceInput.min = "0";
    priceInput.max = "999999999";
    priceInput.step = "0.01";
    priceInput.value = price;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "remove-service-button";
    removeButton.textContent = "Удалить услугу";

    grid.append(nameInput, priceInput);
    item.append(grid, removeButton);

    servicesContainer.appendChild(item);

    nameInput.addEventListener("input", updatePreview);
    priceInput.addEventListener("input", updatePreview);

    removeButton.addEventListener("click", function () {
        item.remove();
        updatePreview();
        showMessage("");
    });

    updatePreview();
}


// Получаем услуги из формы
function getServices() {
    const items = servicesContainer.querySelectorAll(
        ".service-editor-item"
    );

    return Array.from(items).map(function (item) {
        return {
            name: item.querySelector(".service-name").value.trim(),
            price: item.querySelector(".service-price").value
        };
    });
}


// Обновляем предварительный просмотр
function updatePreview() {
    const name = businessName.value.trim();
    const description = businessDescription.value.trim();
    const phone = businessPhone.value.trim();

    document.getElementById("previewName").textContent =
        name || "Название бизнеса";

    document.getElementById("previewDescription").textContent =
        description || "Описание вашего бизнеса появится здесь.";

    document.getElementById("previewPhone").textContent =
        phone || "Не указан";

    services = getServices();

    serviceCount.textContent =
        services.length + (services.length === 1 ? " услуга" :
        services.length >= 2 && services.length <= 4 ? " услуги" :
        " услуг");

    previewServices.replaceChildren();

    const visibleServices = services.filter(function (service) {
        return service.name || service.price !== "";
    });

    if (visibleServices.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty-preview";
        empty.textContent =
            "Добавьте услуги, чтобы увидеть их здесь.";

        previewServices.appendChild(empty);
        return;
    }

    visibleServices.forEach(function (service) {
        const row = document.createElement("div");
        row.className = "live-service";

        const serviceName = document.createElement("span");
        serviceName.textContent =
            service.name || "Новая услуга";

        const servicePrice = document.createElement("strong");

        if (service.price !== "" &&
            Number.isFinite(Number(service.price)) &&
            Number(service.price) >= 0) {
            servicePrice.textContent =
                Number(service.price).toLocaleString("ru-RU") + " ₽";
        } else {
            servicePrice.textContent = "Цена не указана";
        }

        row.append(serviceName, servicePrice);
        previewServices.appendChild(row);
    });
}


// Сообщения редактора
function showMessage(message) {
    editorMessage.textContent = message;
}


// Добавление новой услуги
addServiceButton.addEventListener("click", function () {
    createService();
    showMessage("");
});


// Обновление предпросмотра при вводе
[businessName, businessDescription, businessPhone].forEach(
    function (field) {
        field.addEventListener("input", updatePreview);
    }
);


// Сохранение прайса
savePriceButton.addEventListener("click", function () {
    const data = {
        name: businessName.value.trim(),
        description: businessDescription.value.trim(),
        phone: businessPhone.value.trim(),
        services: getServices()
    };

    if (!data.name) {
        showMessage("Введите название вашего бизнеса.");
        businessName.focus();
        return;
    }

    const validServices = data.services.filter(function (service) {
        return service.name && service.price !== "" &&
            Number.isFinite(Number(service.price)) &&
            Number(service.price) >= 0;
    });

    data.services = validServices;

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        showMessage("✓ Прайс успешно сохранён в этом браузере!");
    } catch (error) {
        showMessage("Не удалось сохранить данные. Проверьте браузер.");
    }
});


// Загрузка сохранённого прайса
function loadPrice() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (!saved) {
            createService();
            return;
        }

        const data = JSON.parse(saved);

        businessName.value = data.name || "";
        businessDescription.value = data.description || "";
        businessPhone.value = data.phone || "";

        servicesContainer.replaceChildren();

        if (Array.isArray(data.services) && data.services.length) {
            data.services.forEach(function (service) {
                createService(service.name, service.price);
            });
        } else {
            createService();
        }

        updatePreview();

    } catch (error) {
        console.error("Ошибка загрузки прайса:", error);
        createService();
    }
}


// Очистка редактора
clearPriceButton.addEventListener("click", function () {
    const confirmed = confirm(
        "Удалить текущие данные прайса и сохранённую копию?"
    );

    if (!confirmed) return;

    businessName.value = "";
    businessDescription.value = "";
    businessPhone.value = "";

    servicesContainer.replaceChildren();
    localStorage.removeItem(STORAGE_KEY);

    createService();
    updatePreview();

    showMessage("Редактор очищен.");
});


// Запуск приложения
loadPrice();

console.log("PricePilot Builder запущен!");
