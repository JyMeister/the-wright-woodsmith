const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const images = Array.from(document.querySelectorAll('.expandable'));
let currentIndex = 0;

function showImage(index) {
    // Wrap around: past the last goes to the first, before the first goes to the last
    currentIndex = (index + images.length) % images.length;
    const img = images[currentIndex];
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
}

function openLightBox(index) {
    showImage(index);
    lightbox.showModal();
}

images.forEach((img, index) => {
    img.addEventListener('click', () => openLightBox(index));
    img.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
            e.preventDefault();
            openLightBox(index);
        }
    });
});

document.getElementById('next').addEventListener('click', () => showImage(currentIndex + 1));
document.getElementById('prev').addEventListener('click', () => showImage(currentIndex - 1));

// Close when clicking the dark background or the image, but not the arrows
lightbox.addEventListener('click', e => {
    if (e.target === lightbox || e.target === lightboxImg) {
        lightbox.close();
    }
});

// Left/right arrow keys also navigate while the popup is open
lightbox.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') showImage(currentIndex + 1);
    if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
});