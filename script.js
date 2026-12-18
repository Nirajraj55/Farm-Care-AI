
const leafImage = document.getElementById("leafImage");
const preview = document.getElementById("preview");
const fileName = document.getElementById("fileName");

const uploadBox = document.getElementById("uploadBox");
const removeImage = document.getElementById("removeImage");
const analyzeButton = document.getElementById("analyzeButton");
const statusMessage = document.getElementById("statusMessage");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

let currentImageURL = null;

// IMAGE VALIDATION AND PREVIEW

function handleImage(file) {

    statusMessage.textContent = "";

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png"];

    if (!allowedTypes.includes(file.type)) {
        statusMessage.textContent = "Please select a JPG or PNG image.";
        statusMessage.style.color = "red";
        leafImage.value = "";
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        statusMessage.textContent = "Image size must be less than 5 MB.";
        statusMessage.style.color = "red";
        leafImage.value = "";
        return;
    }

    if (currentImageURL) {
        URL.revokeObjectURL(currentImageURL);
    }

    currentImageURL = URL.createObjectURL(file);

    preview.src = currentImageURL;
    preview.style.display = "block";

    fileName.textContent = file.name;

    removeImage.classList.remove("hidden");
    analyzeButton.classList.remove("hidden");

    statusMessage.textContent = "Image uploaded successfully!";
    statusMessage.style.color = "#267747";
}

// FILE INPUT

leafImage.addEventListener("change", function () {
    handleImage(this.files[0]);
});

// REMOVE IMAGE

removeImage.addEventListener("click", function () {

    if (currentImageURL) {
        URL.revokeObjectURL(currentImageURL);
        currentImageURL = null;
    }

    leafImage.value = "";
    preview.src = "";
    preview.style.display = "none";

    fileName.textContent = "";

    removeImage.classList.add("hidden");
    analyzeButton.classList.add("hidden");

    statusMessage.textContent = "Image removed.";
    statusMessage.style.color = "#267747";
});

// DRAG AND DROP

uploadBox.addEventListener("dragover", function (event) {
    event.preventDefault();
    uploadBox.classList.add("drag-over");
});

uploadBox.addEventListener("dragleave", function () {
    uploadBox.classList.remove("drag-over");
});

uploadBox.addEventListener("drop", function (event) {

    event.preventDefault();
    uploadBox.classList.remove("drag-over");

    const file = event.dataTransfer.files[0];

    if (file) {
        handleImage(file);
    }
});

// ANALYZE BUTTON

analyzeButton.addEventListener("click", function () {

    if (!leafImage.files[0]) {
        statusMessage.textContent = "Please upload an image first.";
        statusMessage.style.color = "red";
        return;
    }

    statusMessage.textContent =
        "Image preview is ready. Connect your trained AI model to get disease predictions.";

    statusMessage.style.color = "#267747";
});

// MOBILE NAVIGATION

menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });

});

// CURRENT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();