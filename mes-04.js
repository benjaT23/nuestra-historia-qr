(() => {
    const photoLightbox = document.getElementById('monthFourLightbox');
    const lightboxImage = document.getElementById('monthFourLightboxImage');
    const lightboxCaption = document.getElementById('monthFourLightboxCaption');
    const closePhotoLightbox = document.getElementById('closeMonthFourPhoto');

    document.querySelectorAll('.month-four-photo').forEach(photo => {
        photo.addEventListener('click', () => {
            if (!photoLightbox || !lightboxImage || !lightboxCaption) return;
            lightboxImage.src = photo.dataset.photo || '';
            lightboxImage.alt = photo.querySelector('img')?.alt || 'Recuerdo ampliado del cuarto mes';
            lightboxCaption.textContent = photo.dataset.caption || '';
            photoLightbox.showModal();
        });
    });

    if (photoLightbox && closePhotoLightbox) {
        closePhotoLightbox.addEventListener('click', () => photoLightbox.close());
        photoLightbox.addEventListener('click', event => {
            if (event.target === photoLightbox) photoLightbox.close();
        });
    }
})();
