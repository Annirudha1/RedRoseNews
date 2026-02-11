// app.js - Hindi News Portal

document.addEventListener("DOMContentLoaded", () => {
    renderNavbar();
    renderFooter();
    renderNewsCards();
    renderSidebar();
    attachNavEvents();
});

/* ================= NAVBAR ================= */

function renderNavbar(){
    document.getElementById("navbar").innerHTML = `
        <div class="nav-logo">
            <img src="photo/RED%20ROSE%20NEWS%20ICON.jpeg">
            <span>RED ROSE NEWS</span>
        </div>
        <nav class="nav-links">
            <a href="#" id="homeBtn">होम</a>
            <a href="#" id="galleryBtn">गैलरी</a>
            <a href="#" id="aboutBtn">हमारे बारे में</a>
            <a href="#" id="contactBtn">संपर्क करें</a>
        </nav>
    `;
}

function attachNavEvents(){
    document.getElementById("homeBtn").onclick = e => {
        e.preventDefault();
        renderNewsCards();
        document.getElementById("news-grid")
            .scrollIntoView({behavior:"smooth"});
    };

    document.getElementById("galleryBtn").onclick = e => {
        e.preventDefault();
        renderGallery();
        document.getElementById("gallery-section")
            .scrollIntoView({behavior:"smooth"});
    };

    document.getElementById("aboutBtn").onclick = e => {
        e.preventDefault();
        document.getElementById("about-section")
            .scrollIntoView({behavior:"smooth"});
    };

    document.getElementById("contactBtn").onclick = e => {
        e.preventDefault();
        document.getElementById("contact-section")
            .scrollIntoView({behavior:"smooth"});
    };
}

/* ================= FOOTER ================= */

function renderFooter(){
    document.getElementById("footer").innerHTML =
        `© 2026 RED ROSE NEWS | सभी अधिकार सुरक्षित`;
}

/* ================= NEWS ================= */

const newsData = [
    { youtube:"https://youtu.be/tQGHns1e3tM" },
    { youtube:"https://youtu.be/H_QV5fFLEa4" },
    { youtube:"https://youtu.be/n_FSb1LeVl8" },
    { youtube:"https://youtu.be/p_1J5CLlIMY" }
];

async function getYouTubeData(url){
    const res = await fetch(
        `https://www.youtube.com/oembed?url=${url}&format=json`
    );
    return await res.json();
}

async function renderNewsCards(){
    const grid = document.getElementById("news-grid");
    grid.innerHTML = "";

    newsData.forEach(async (item, index) => {
        const yt = await getYouTubeData(item.youtube);
        const videoId = getVideoId(item.youtube);

        grid.innerHTML += `
            <div class="news-card">
                <div class="video-thumb" 
                     onclick="playInlineVideo(this,'${videoId}')">
                    <img src="${yt.thumbnail_url}">
                </div>
                <div class="news-card-content">
                    <b>${yt.title}</b>
                </div>
            </div>
        `;
    });
}

/* ================= INLINE VIDEO ================= */

function getVideoId(url){
    if(url.includes("youtu.be")){
        return url.split("/").pop();
    }
    return url.split("v=")[1];
}

function playInlineVideo(container, videoId){
    container.innerHTML = `
        <iframe 
            src="https://www.youtube.com/embed/${videoId}?autoplay=1"
            frameborder="0"
            allow="autoplay; encrypted-media"
            allowfullscreen
            style="width:100%;height:180px;">
        </iframe>
    `;
}

/* ================= GALLERY ================= */

const galleryImages = [
    { img:"photo/image1.jpeg", desc:"कार्यक्रम का उद्घाटन समारोह" },
    { img:"photo/image2.jpeg", desc:"स्थानीय लोगों की भागीदारी" },
    { img:"photo/image3.jpeg", desc:"समारोह में मुख्य अतिथि" },
    { img:"photo/image4.jpeg", desc:"सांस्कृतिक कार्यक्रम की झलक" }
];


function renderGallery(){
    const section = document.getElementById("gallery-section");

    section.innerHTML = `
        <h2 style="text-align:center;color:#b71c1c;">फोटो गैलरी</h2>
        <div class="main-news-grid">
        ${galleryImages.map(img=>`
            <div class="news-card">
                <img src="${img}">
            </div>
        `).join("")}
        </div>
    `;
}

/* ================= SIDEBAR ================= */

function renderSidebar(){
    document.getElementById("sidebar").innerHTML =
        `<h3>लेटेस्ट न्यूज़</h3>`;
}
