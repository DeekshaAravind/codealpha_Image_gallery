// Get all images
const galleryImages = document.querySelectorAll(".gallery img");

// Store image sources
const imageList = [];

galleryImages.forEach(img => {
    imageList.push(img.src);
});

let currentIndex = 0;

// Open Lightbox
function openLightbox(index) {
    currentIndex = index;
    document.getElementById("lightbox").style.display = "flex";
    document.getElementById("lightbox-img").src = imageList[currentIndex];
}

// Close Lightbox
function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}

// Previous / Next Image
function changeImage(step) {

    currentIndex += step;

    if (currentIndex < 0) {
        currentIndex = imageList.length - 1;
    }

    if (currentIndex >= imageList.length) {
        currentIndex = 0;
    }

    document.getElementById("lightbox-img").src = imageList[currentIndex];
}

// Filter Images
function filterImages(category) {

    const images = document.querySelectorAll(".image");

    images.forEach(img => {

        if (category === "all") {
            img.style.display = "block";
        }
        else if (img.classList.contains(category)) {
            img.style.display = "block";
        }
        else {
            img.style.display = "none";
        }

    });

    // Active Button Highlight
    const buttons = document.querySelectorAll(".buttons button");

    buttons.forEach(btn => btn.classList.remove("active"));

    event.target.classList.add("active");
}

// Close when clicking outside image
window.onclick = function(e){

    const lightbox = document.getElementById("lightbox");

    if(e.target === lightbox){
        closeLightbox();
    }

}

// Keyboard Support
document.addEventListener("keydown", function(e){

    const lightbox = document.getElementById("lightbox");

    if(lightbox.style.display === "flex"){

        if(e.key === "ArrowRight"){
            changeImage(1);
        }

        if(e.key === "ArrowLeft"){
            changeImage(-1);
        }

        if(e.key === "Escape"){
            closeLightbox();
        }

    }

});