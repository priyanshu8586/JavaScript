
let button = document.querySelector("#generate");

button.addEventListener("click", function () {

    // Get user data
    let title = document.querySelector("#title").value;
    let cName = document.querySelector("#channel").value;
    let views = Number(document.querySelector("#views").value);
    let monthsOld = Number(document.querySelector("#months").value);
    let duration = document.querySelector("#duration").value;
    let thumbnail = document.querySelector("#thumbnail").value;

    // Validate inputs
    if (!title || !cName || !views || !duration || !thumbnail) {
        alert("Please fill all required fields!");
        return;
    }

    // Create card
    createCard(title, cName, views, monthsOld, duration, thumbnail);
});


function createCard(title, cName, views, monthsOld, duration, thumbnail) {

    let card = document.createElement("div");
    card.className = "card";

    let thumb = document.createElement("div");
    thumb.className = "thumbnail";

    let img = document.createElement("img");
    img.src = thumbnail;
    img.alt = title;

    let time = document.createElement("span");
    time.className = "duration";
    time.textContent = duration;

    thumb.append(img, time);

    let details = document.createElement("div");
    details.className = "details";

    let heading = document.createElement("h3");
    heading.className = "title";
    heading.textContent = title;

    let info = document.createElement("p");
    info.className = "info";

    let formattedViews = views >= 1000000
        ? (views / 1000000).toFixed(1) + "M"
        : views >= 1000
        ? (views / 1000).toFixed(0) + "K"
        : views;

    info.textContent =
        `${cName} · ${formattedViews} views · ${monthsOld} months ago`;

    details.append(heading, info);
    card.append(thumb, details);

    document.querySelector(".container-cards").append(card);
}


// Thumbnail: paste or drag and drop
const thumbInput = document.querySelector("#thumbnail");
thumbInput.placeholder = "Thumbnail: URL, paste or drop image";

function useImage(file) {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => thumbInput.value = reader.result;
    reader.readAsDataURL(file);
}

document.addEventListener("paste", e => {
    const file = [...e.clipboardData.files].find(f => f.type.startsWith("image/"));
    if (file) { e.preventDefault(); useImage(file); }
});

document.addEventListener("dragover", e => e.preventDefault());
document.addEventListener("drop", e => {
    const file = e.dataTransfer.files[0];
    if (file) { e.preventDefault(); useImage(file); }
});

// Download button on every card
const cards = document.querySelector(".container-cards");

new MutationObserver(() => {
    cards.querySelectorAll(".card").forEach(card => {
        if (card.querySelector(".download")) return;
        const btn = document.createElement("button");
        btn.className = "download";
        btn.textContent = "Download";
        btn.onclick = () => downloadCard(card);
        card.append(btn);
        card.querySelector(".details").dataset.take =
            String([...cards.children].indexOf(card) + 1).padStart(2, "0");
    });
}).observe(cards, { childList: true });

async function downloadCard(card) {
    try {
        await fetch(card.querySelector("img").src);
        const btn = card.querySelector(".download");
        const url = await htmlToImage.toPng(card, {
            pixelRatio: 2,
            height: card.offsetHeight - btn.offsetHeight - 14,
            style: { animation: "none" },
            filter: node => node.className !== "download"
        });
        const link = document.createElement("a");
        link.href = url;
        link.download = "video-card.png";
        link.click();
    } catch {
        alert("Cannot download this image. Save the thumbnail, then drag and drop it.");
    }
}

// Upload box under the URL field
const box = document.createElement("label");
box.className = "drop-box";

const boxText = document.createElement("span");
boxText.textContent = "Tap to choose image, or drag and drop here";

const picker = document.createElement("input");
picker.type = "file";
picker.accept = "image/*";

box.append(boxText, picker);
thumbInput.after(box);
thumbInput.placeholder = "Paste image URL here";

function showName(file) {
    if (file && file.type.startsWith("image/")) boxText.textContent = "Selected: " + file.name;
}

picker.addEventListener("change", () => {
    useImage(picker.files[0]);
    showName(picker.files[0]);
});

document.addEventListener("drop", e => showName(e.dataTransfer.files[0]));