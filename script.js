
// ELEMENTOS
const intro = document.getElementById("intro");
const home = document.getElementById("home");
const enterButton = document.getElementById("enterButton");
const starsContainer = document.getElementById("stars");

// CRIAR ESTRELAS
function createStars(amount = 100) {
    for (let i = 0; i < amount; i++) {
        const star = document.createElement("div");

        star.classList.add("star");

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        star.style.animationDelay =
            Math.random() * 3 + "s";

        star.style.animationDuration =
            (2 + Math.random() * 3) + "s";

        starsContainer.appendChild(star);
    }
}

createStars();

// ENTRAR NO SITE

enterButton.addEventListener("click", () => {
    intro.classList.add("hidden");
    home.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // COMEÇAR CHUVA DE MIMIKYUS
    createFallingMimikyu();
    setInterval(createFallingMimikyu, 1800);
});

// NAVEGAÇÃO ENTRE AS PÁGINAS

const galleryPage = document.getElementById("galleryPage");
const backButton = document.getElementById("backButton");

document.querySelectorAll(".nav-item").forEach(button => {
    button.addEventListener("click", () => {
        const section = button.dataset.section;

        if (section === "gallery") {
            home.classList.add("hidden");
            galleryPage.classList.remove("hidden");
            window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
            showMessage("Esse cantinho ainda está sendo preparado ♡");
        }
    });
});

// VOLTAR AO MENU

backButton.addEventListener("click", () => {

    galleryPage.classList.add("hidden");
    home.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// MENSAGEM TEMPORÁRIA
function showMessage(message) {
    let toast = document.querySelector(".toast");

    if (!toast) {
        toast = document.createElement("div");
        toast.classList.add("toast");
        document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(window.toastTimeout);

    window.toastTimeout = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}
// CHUVA DE MIMIKYUS

function createFallingMimikyu() {
    const mimikyu = document.createElement("img");

    mimikyu.src = "assets/images/mimikyu/mimikyu.png";
    mimikyu.classList.add("falling-mimikyu");

    mimikyu.style.left = Math.random() * 95 + "vw";

    document.getElementById("mimikyuRain").appendChild(mimikyu);

    setTimeout(() => {
        mimikyu.remove();
    }, 9500);
}

// =================================
// VISUALIZADOR DA MINI GALERIA
// =================================

const photoViewer = document.getElementById("photoViewer");
const viewerImage = document.getElementById("viewerImage");
const viewerCounter = document.getElementById("viewerCounter");

const closeViewer = document.getElementById("closeViewer");
const prevPhoto = document.getElementById("prevPhoto");
const nextPhoto = document.getElementById("nextPhoto");

let currentPhotos = [];
let currentPhotoIndex = 0;

// ABRIR UMA FOTO
function openPhotoViewer(photos, index) {
    currentPhotos = photos;
    currentPhotoIndex = index;

    updateViewer();

    photoViewer.classList.remove("hidden");
}

// ATUALIZAR FOTO
function updateViewer() {
    viewerImage.src = currentPhotos[currentPhotoIndex];

    viewerCounter.textContent =
        `${currentPhotoIndex + 1} / ${currentPhotos.length}`;
}

// FOTO ANTERIOR
prevPhoto.addEventListener("click", () => {
    currentPhotoIndex =
        (currentPhotoIndex - 1 + currentPhotos.length) % currentPhotos.length;

    updateViewer();
});

// PRÓXIMA FOTO
nextPhoto.addEventListener("click", () => {
    currentPhotoIndex =
        (currentPhotoIndex + 1) % currentPhotos.length;

    updateViewer();
});

// FECHAR
closeViewer.addEventListener("click", () => {
    photoViewer.classList.add("hidden");
});

// CLICAR NO FUNDO PARA FECHAR
photoViewer.addEventListener("click", (event) => {
    if (event.target === photoViewer) {
        photoViewer.classList.add("hidden");
    }
});

// TORNAR OS PAINÉIS CLICÁVEIS
document.querySelectorAll(".photo-stack").forEach(stack => {
    const photos = Array.from(stack.querySelectorAll("img"))
        .map(img => img.src);

    stack.querySelectorAll("img").forEach((img, index) => {
        img.style.cursor = "pointer";

        img.addEventListener("click", () => {
            openPhotoViewer(photos, index);
        });
    });
});