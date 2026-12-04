const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeDialogButton = document.getElementById('close-dialog');

function openLightBox(img) {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.showModal();
}

document.querySelectorAll('.expandable').forEach(img => {
    img.addEventListener('click', () => openLightBox(img));
    img.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
            e.preventDefault();
            openLightBox(img);
        }
    });
});

lightbox.addEventListener('click', () => {
    lightbox.close();
});