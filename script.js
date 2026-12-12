// SESSION TIMER SETTINGS
const SESSION_TIME = window.matchMedia("(max-width: 650px)").matches
    ? 30 * 60
    : 10 * 60;
let remainingTime = SESSION_TIME;
let timerInterval;

// DISPLAY TIMER
function updateTimer() {

    let hours = Math.floor(remainingTime / 3600);
    let minutes = Math.floor((remainingTime % 3600) / 60);
    let seconds = remainingTime % 60;

    document.getElementById("timer").textContent =
        String(hours).padStart(2, '0') + ":" +
        String(minutes).padStart(2, '0') + ":" +
        String(seconds).padStart(2, '0');

}

// RESET SESSION TIMER
function resetTimer() {

    remainingTime = SESSION_TIME;
    updateTimer();

}

// START SESSION TIMER
function startTimer() {

    clearInterval(timerInterval);

    timerInterval = setInterval(function() {

        if (remainingTime > 0) {

            remainingTime--;
            updateTimer();

        } else {

            clearInterval(timerInterval);

            alert("Your session has expired due to inactivity. Please login again.");

            const loginForm = document.getElementById("loginForm");
            if (loginForm) {
                loginForm.reset();
                document.getElementById("message").textContent =
                    "Session expired. Please login again.";
                resetTimer();
                startTimer();
            } else {
                window.location.href = "index.html";
            }

        }

    }, 1000);

}

// USER ACTIVITY DETECTION
["mousemove", "keydown", "click", "scroll", "touchstart"]
.forEach(function(eventName) {

    document.addEventListener(eventName, function() {
        resetTimer();
    });

});

// LOGIN FUNCTION
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let username = document.getElementById("username").value;
        let password = document.getElementById("password").value;

        if (username.trim() !== "" && password.trim() !== "") {

            document.getElementById("message").style.color = "green";

            document.getElementById("message").textContent =
                "Login form submitted successfully!";

            resetTimer();

        } else {

            document.getElementById("message").textContent =
                "Please enter username and password.";

        }

    });
}

// OTHER BUTTONS
function subscribe() {
    alert("Subscription page coming soon!");
}

function profile() {
    alert("Please login to view your profile.");
}

function forgotPassword(event) {
    event.preventDefault();
    alert("Please contact the administrator to reset your password.");
}

function aboutUs(event) {
    event.preventDefault();
    alert("Welcome to Green Garden!");
}

function contactUs(event) {
    event.preventDefault();
    alert("Contact us for more information.");
}

function documentation(event) {
    event.preventDefault();
    alert("Documentation page coming soon!");
}

// INITIALIZE
const passwordInput = document.getElementById("password");
const passwordToggle = document.getElementById("passwordToggle");

if (passwordInput && passwordToggle) {
    passwordToggle.addEventListener("click", function() {
        const showPassword = passwordInput.type === "password";
        passwordInput.type = showPassword ? "text" : "password";
        passwordToggle.classList.toggle("is-visible", showPassword);
        passwordToggle.setAttribute(
            "aria-label",
            showPassword ? "Hide password" : "Show password"
        );
        passwordToggle.title = showPassword ? "Hide password" : "Show password";
    });
}

updateTimer();
startTimer();


// function loginUser(event) {

//     event.preventDefault();

//     let username = document.getElementById("username").value;
//     let password = document.getElementById("password").value;

//     if (username === "admin" && password === "Admin@123") {

//         sessionStorage.setItem("isLoggedIn", "true");
//         sessionStorage.setItem("username", username);

//         document.getElementById("message").style.color = "green";
//         document.getElementById("message").innerText =
//             "Login Successful!";

//         setTimeout(function() {
//             window.location.href = "dashboard.html";
//         }, 1000);

//     } else {

//         document.getElementById("message").style.color = "red";
//         document.getElementById("message").innerText =
//             "Invalid Username or Password!";

//     }

//     return false;
// }


// DEMO LOGIN CREDENTIALS
const validUsername = "admin";
const validPassword = "Admin@123";

// LOGIN FUNCTION
if (loginForm) {
    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value;

        const message = document.getElementById("message");

        if (username === validUsername && password === validPassword) {

            message.style.color = "green";
            message.textContent = "Login successful! Redirecting...";

            // Store demo login status
            sessionStorage.setItem("isLoggedIn", "true");
            sessionStorage.setItem("username", username);

            // Redirect to dashboard
            setTimeout(function() {
                window.location.href = "dashbord.html";
            }, 1000);

        } else {

            message.style.color = "red";
            message.textContent = "Invalid username or password!";

        }

    });
}

// Dashboard.html

/* HERO SLIDER */
const heroSlider = document.getElementById("heroSlider");

if (heroSlider) {
    const heroSlides = Array.from(heroSlider.querySelectorAll(".hero-slide"));
    const heroDots = Array.from(heroSlider.querySelectorAll(".hero-slider-dots button"));
    let activeHeroSlide = 0;
    let heroSliderInterval;

    function showHeroSlide(index) {
        activeHeroSlide = (index + heroSlides.length) % heroSlides.length;
        heroSlides.forEach(function(slide, slideIndex) {
            const isActive = slideIndex === activeHeroSlide;
            slide.hidden = !isActive;
            slide.setAttribute("aria-hidden", String(!isActive));
            heroDots[slideIndex].classList.toggle("active", isActive);
            if (isActive) {
                heroDots[slideIndex].setAttribute("aria-current", "true");
            } else {
                heroDots[slideIndex].removeAttribute("aria-current");
            }
        });
    }

    function startHeroSlider() {
        clearInterval(heroSliderInterval);
        heroSliderInterval = setInterval(function() {
            showHeroSlide(activeHeroSlide + 1);
        }, 10000);
    }

    heroSlider.querySelector(".hero-slider-previous").addEventListener("click", function() {
        showHeroSlide(activeHeroSlide - 1);
        startHeroSlider();
    });

    heroSlider.querySelector(".hero-slider-next").addEventListener("click", function() {
        showHeroSlide(activeHeroSlide + 1);
        startHeroSlider();
    });

    heroDots.forEach(function(dot, index) {
        dot.addEventListener("click", function() {
            showHeroSlide(index);
            startHeroSlider();
        });
    });

    heroSlider.addEventListener("mouseenter", function() {
        clearInterval(heroSliderInterval);
    });

    heroSlider.addEventListener("mouseleave", startHeroSlider);
    showHeroSlide(0);
    startHeroSlider();
}

/* SIDEBAR MENU */
const sidebar = document.getElementById("sidebar");
const menuButton = document.getElementById("menuButton");

function toggleMenu() {
    if (!sidebar || !menuButton) return;
    const isCollapsed = sidebar.classList.toggle("collapsed");
    menuButton.setAttribute("aria-expanded", String(!isCollapsed));
}

function closeMenu() {
    if (!sidebar || !menuButton) return;
    sidebar.classList.add("collapsed");
    menuButton.setAttribute("aria-expanded", "false");
}

if (sidebar && menuButton) {
    document.addEventListener("click", function(event) {
        if (!sidebar.contains(event.target) && !menuButton.contains(event.target)) {
            closeMenu();
        }
    });

    window.addEventListener("pageshow", closeMenu);
}

function selectModule(element, moduleName) {

    document.querySelectorAll(".module")
    .forEach(function(item) {
        item.classList.remove("active");
    });

    if (element) {
        element.classList.add("active");
    } else {
        document.querySelectorAll(".module").forEach(function(item) {
            if (item.innerText.includes(moduleName)) {
                item.classList.add("active");
            }
        });
    }

    const pageTitle = document.getElementById("pageTitle");
    if (pageTitle) {
        pageTitle.textContent =
            moduleName === "Dashboard"
            ? "Welcome to Green Garden ERP 🌿"
            : moduleName + " Module";
    }

    closeMenu();

    if (moduleName === "Photos") {
        openPhotoUpload();
    } else if (moduleName === "Videos" && videoFilesInput) {
        videoFilesInput.click();
    } else if (moduleName === "Music" && musicFilesInput) {
        musicFilesInput.click();
    }
}

const photoUploadModal = document.getElementById("photoUploadModal");
const videoFilesInput = document.getElementById("videoFilesInput");
const musicFilesInput = document.getElementById("musicFilesInput");
const photoFilesInput = document.getElementById("photoFiles");
const photoDropzone = document.getElementById("photoDropzone");
const selectedPhotoFiles = document.getElementById("selectedPhotoFiles");
const uploadPhotosButton = document.getElementById("uploadPhotos");
const uploadedPhotos = document.getElementById("uploadedPhotos");
const closePhotoUploadButton = document.getElementById("closePhotoUpload");
const cancelPhotoUploadButton = document.getElementById("cancelPhotoUpload");
const photosCount = document.getElementById("photosCount");
const latestPhotoName = document.getElementById("latestPhotoName");
const videosCount = document.getElementById("videosCount");
const latestVideoName = document.getElementById("latestVideoName");
const musicCount = document.getElementById("musicCount");
const latestMusicName = document.getElementById("latestMusicName");

let photosToUpload = [];
const uploadedMediaCounts = { video: 0, audio: 0 };

function updateMediaSummary(input, mediaType, countElement, latestNameElement) {
    const selectedFiles = Array.from(input.files).filter(function(file) {
        return file.type.startsWith(mediaType + "/");
    });

    if (selectedFiles.length === 0) return;

    uploadedMediaCounts[mediaType] += selectedFiles.length;
    const count = uploadedMediaCounts[mediaType];
    const latestFileName = selectedFiles[selectedFiles.length - 1].name;
    const countLabel = mediaType === "video"
        ? count + " video" + (count === 1 ? "" : "s") + " uploaded"
        : count + " music file" + (count === 1 ? "" : "s") + " uploaded";
    const styledCountLabel = mediaType === "video"
        ? count + (count === 1 ? " 𝓿𝓲𝓭𝓮𝓸" : " 𝓿𝓲𝓭𝓮𝓸𝓼") + " 𝓾𝓹𝓵𝓸𝓪𝓭𝓮𝓭"
        : count + (count === 1 ? " 𝓶𝓾𝓼𝓲𝓬 𝓯𝓲𝓵𝓮" : " 𝓶𝓾𝓼𝓲𝓬 𝓯𝓲𝓵𝓮𝓼") +
            " 𝓾𝓹𝓵𝓸𝓪𝓭𝓮𝓭";

    countElement.textContent = styledCountLabel;
    countElement.setAttribute("aria-label", countLabel);
    latestNameElement.textContent = latestFileName;
    latestNameElement.setAttribute("aria-label", latestFileName);
    input.value = "";
}

if (videoFilesInput && videosCount && latestVideoName) {
    videoFilesInput.addEventListener("change", function() {
        updateMediaSummary(videoFilesInput, "video", videosCount, latestVideoName);
    });
}

if (musicFilesInput && musicCount && latestMusicName) {
    musicFilesInput.addEventListener("change", function() {
        updateMediaSummary(musicFilesInput, "audio", musicCount, latestMusicName);
    });
}

function openPhotoUpload() {
    if (!photoUploadModal) return;

    document.querySelectorAll("[data-upload-tab]").forEach(function(tab) {
        const isOptionsTab = tab.dataset.uploadTab === "options";
        tab.classList.toggle("active", isOptionsTab);
        tab.setAttribute("aria-selected", String(isOptionsTab));
    });
    document.querySelectorAll("[data-upload-panel]").forEach(function(panel) {
        panel.hidden = panel.dataset.uploadPanel !== "options";
    });

    photoUploadModal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("browsePhotos").focus();
}

function closePhotoUpload() {
    if (!photoUploadModal) return;

    photoUploadModal.hidden = true;
    document.body.style.overflow = "";
    photosToUpload = [];
    photoFilesInput.value = "";
    selectedPhotoFiles.textContent = "No photos selected";
    uploadPhotosButton.disabled = true;
    document.getElementById("menuButton").focus();
}

function setPhotosToUpload(files) {
    photosToUpload = Array.from(files).filter(function(file) {
        return file.type.startsWith("image/");
    });

    selectedPhotoFiles.textContent = photosToUpload.length
        ? photosToUpload.map(function(file) { return file.name; }).join(", ")
        : "No photos selected";
    uploadPhotosButton.disabled = photosToUpload.length === 0;
}

if (photoUploadModal && photoFilesInput && photoDropzone && uploadPhotosButton && uploadedPhotos) {
    document.getElementById("browsePhotos").addEventListener("click", function() {
        photoFilesInput.click();
    });

    photoFilesInput.addEventListener("change", function() {
        setPhotosToUpload(photoFilesInput.files);
    });

    photoDropzone.addEventListener("dragover", function(event) {
        event.preventDefault();
        photoDropzone.classList.add("dragging");
    });

    photoDropzone.addEventListener("dragleave", function(event) {
        if (!photoDropzone.contains(event.relatedTarget)) {
            photoDropzone.classList.remove("dragging");
        }
    });

    photoDropzone.addEventListener("drop", function(event) {
        event.preventDefault();
        photoDropzone.classList.remove("dragging");
        setPhotosToUpload(event.dataTransfer.files);
    });

    uploadPhotosButton.addEventListener("click", function() {
        if (photosToUpload.length === 0) return;

        let latestFileName;

        photosToUpload.forEach(function(file) {
            const photo = document.createElement("figure");
            photo.className = "uploaded-photo";

            const image = document.createElement("img");
            image.src = URL.createObjectURL(file);
            image.alt = file.name;
            latestFileName = file.name;

            const caption = document.createElement("figcaption");
            caption.textContent = file.name;

            photo.append(image, caption);
            uploadedPhotos.appendChild(photo);
        });

        const uploadedPhotoCount = uploadedPhotos.children.length;
        const photoWord = uploadedPhotoCount === 1 ? "𝓹𝓱𝓸𝓽𝓸" : "𝓹𝓱𝓸𝓽𝓸𝓼";
        photosCount.textContent =
            uploadedPhotoCount + " " + photoWord + " 𝓾𝓹𝓵𝓸𝓪𝓭𝓮𝓭";
        photosCount.setAttribute(
            "aria-label",
            uploadedPhotoCount + " photo" +
                (uploadedPhotoCount === 1 ? "" : "s") + " uploaded"
        );
        latestPhotoName.textContent = latestFileName;
        latestPhotoName.setAttribute("aria-label", latestFileName);
        uploadedPhotos.hidden = false;
        closePhotoUpload();
    });

    closePhotoUploadButton.addEventListener("click", closePhotoUpload);
    cancelPhotoUploadButton.addEventListener("click", closePhotoUpload);

    photoUploadModal.addEventListener("click", function(event) {
        if (event.target === photoUploadModal) {
            closePhotoUpload();
        }
    });

    document.addEventListener("keydown", function(event) {
        if (event.key === "Escape" && !photoUploadModal.hidden) {
            closePhotoUpload();
        }
    });

    document.querySelectorAll("[data-upload-tab]").forEach(function(tab) {
        tab.addEventListener("click", function() {
            const activePanel = tab.dataset.uploadTab;

            document.querySelectorAll("[data-upload-tab]").forEach(function(item) {
                const isActive = item === tab;
                item.classList.toggle("active", isActive);
                item.setAttribute("aria-selected", String(isActive));
            });

            document.querySelectorAll("[data-upload-panel]").forEach(function(panel) {
                panel.hidden = panel.dataset.uploadPanel !== activePanel;
            });
        });
    });
}


/* PROFILE DROPDOWN */
function toggleProfile() {
    document.getElementById("profileDropdown")
    .classList.toggle("show");
}

document.addEventListener("click", function(event) {

    const profile = document.querySelector(".profile-container");

    if (!profile.contains(event.target)) {
        document.getElementById("profileDropdown")
        .classList.remove("show");
    }

});


/* SUBSCRIPTION POPUP */
function openSubscribe() {
    document.getElementById("subscribeModal")
    .classList.add("show");
}

function choosePlan(name, price, validity) {

    alert(
        "Selected Plan: " + name +
        "\nAmount: ₹" + price +
        "\nValidity: " + validity +
        "\n\nContinue to payment integration."
    );

}

function closeModal(id) {
    document.getElementById(id).classList.remove("show");
}


/* EDIT PROFILE */
function openEditProfile() {

    document.getElementById("profileDropdown")
    .classList.remove("show");

    document.getElementById("editModal")
    .classList.add("show");

}

document.getElementById("editForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Profile details saved successfully!");

    closeModal("editModal");

});


/* LOGOUT */
function logout() {

    if (confirm("Are you sure you want to log out?")) {

        window.location.href = "index.html";

    }

}


/* SEARCH MODULES */
function searchModules() {

    let search = document.getElementById("searchInput")
    .value.toLowerCase().trim();

    let modules = document.querySelectorAll(".module");
    let cards = document.querySelectorAll(".card");
    let found = false;

    modules.forEach(function(item) {

        let match = item.innerText.toLowerCase().includes(search);

        item.style.display = (search === "" || match)
            ? "flex" : "none";

        if (match && search !== "") found = true;

    });

    cards.forEach(function(card) {

        let match = card.innerText.toLowerCase().includes(search);

        card.style.display = (search === "" || match)
            ? "block" : "none";

        if (match && search !== "") found = true;

    });

    if (search !== "" && !found) {
        alert("No matching module found!");
    }

}

document.getElementById("searchInput")
.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchModules();
    }
});


/* FOOTER LINKS */
function footerInfo(name, event) {
    event.preventDefault();
    alert(name + " page coming soon!");
}


/* CLOSE MODAL ON OUTSIDE CLICK */
document.querySelectorAll(".modal").forEach(function(modal) {

    modal.addEventListener("click", function(event) {

        if (event.target === modal) {
            modal.classList.remove("show");
        }

    });

});


