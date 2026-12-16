// About page gallery controller
document.addEventListener("DOMContentLoaded", function() {
  const gallery = document.getElementById("lvlAboutGallery");
  if (!gallery) return;
  const slides = gallery.getElementsByClassName("gallery-item");
  const counterEl = document.getElementById("aboutGalCounter");
  const prevBtn = document.getElementById("aboutGalPrev");
  const nextBtn = document.getElementById("aboutGalNext");
  let currentIndex = 0;
  let slideTimeout;
  let isUserInteracting = false;
  let interactionTimer;

  function updateCounter() {
    if (counterEl && slides.length) {
      counterEl.textContent = `${currentIndex + 1} / ${slides.length}`;
    }
  }

  function initGallery() {
    if (slides.length === 0) return;
    updateCounter();
    playSlide(0);

    gallery.addEventListener('scroll', () => {
      const slideWidth = gallery.clientWidth;
      if (!slideWidth) return;
      const newIndex = Math.round(gallery.scrollLeft / slideWidth);
      if (newIndex !== currentIndex && newIndex >= 0 && newIndex < slides.length) {
        currentIndex = newIndex;
        updateCounter();
        const currentSlide = slides[currentIndex];
        if (currentSlide.getAttribute("data-type") === "video") {
          const video = currentSlide.querySelector("video");
          if (video && video.paused) {
            video.play().catch(() => {});
          }
        }
      }
    }, { passive: true });

    gallery.addEventListener('touchstart', userInteractionTrigger, { passive: true });
    gallery.addEventListener('mousedown', userInteractionTrigger);

    prevBtn?.addEventListener('click', () => {
      userInteractionTrigger();
      const target = (currentIndex - 1 + slides.length) % slides.length;
      goToSlide(target);
    });
    nextBtn?.addEventListener('click', () => {
      userInteractionTrigger();
      const target = (currentIndex + 1) % slides.length;
      goToSlide(target);
    });
  }

  function userInteractionTrigger() {
    isUserInteracting = true;
    clearTimeout(slideTimeout);
    clearTimeout(interactionTimer);

    interactionTimer = setTimeout(() => {
      isUserInteracting = false;
      playSlide(currentIndex);
    }, 6000);
  }

  function goToSlide(index) {
    currentIndex = index;
    updateCounter();
    gallery.scrollTo({
      left: slides[index].offsetLeft,
      behavior: 'smooth'
    });
    Array.from(slides).forEach(slide => {
      const vid = slide.querySelector("video");
      if (vid) {
        vid.pause();
        vid.currentTime = 0;
      }
    });
    const currentSlide = slides[index];
    if (currentSlide.getAttribute("data-type") === "video") {
      const video = currentSlide.querySelector("video");
      if (video) video.play().catch(() => {});
    }
  }

  function playSlide(index) {
    if (isUserInteracting) return;
    currentIndex = index;
    updateCounter();

    gallery.scrollTo({
      left: slides[index].offsetLeft,
      behavior: 'smooth'
    });

    clearTimeout(slideTimeout);

    const currentSlide = slides[index];
    const type = currentSlide.getAttribute("data-type");

    Array.from(slides).forEach(slide => {
      const vid = slide.querySelector("video");
      if (vid) {
        vid.pause();
        vid.currentTime = 0;
      }
    });

    if (type === "video") {
      const video = currentSlide.querySelector("video");
      if (video) {
        let playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.then(() => {
            video.onended = function() {
              if (!isUserInteracting) nextSlide();
            };
          }).catch(() => {
            slideTimeout = setTimeout(nextSlide, 3000);
          });
        }
      } else {
        slideTimeout = setTimeout(nextSlide, 3000);
      }
    } else {
      slideTimeout = setTimeout(nextSlide, 3000);
    }
  }

  function nextSlide() {
    if (isUserInteracting) return;
    let nextIndex = currentIndex + 1;
    if (nextIndex >= slides.length) {
      nextIndex = 0;
    }
    playSlide(nextIndex);
  }

  setTimeout(initGallery, 500);
});
