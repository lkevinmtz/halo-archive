(function () {
  // Pantalla de carga UNSC / Casco del Jefe Maestro (John-117)
  function initHaloLoader() {
    if (document.getElementById('halo-loader')) return;

    var loader = document.createElement('div');
    loader.id = 'halo-loader';
    loader.setAttribute('aria-label', 'Cargando Halo Archive');
    loader.innerHTML =
      '<div class="halo-loader-inner">' +
        '<div class="halo-loader-ring" aria-hidden="true"></div>' +
        '<svg class="halo-loader-helmet" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
          '<path d="M60 10C34 10 20 27 18 50L15 74L26 88L40 98H80L94 88L105 74L102 50C100 27 86 10 60 10Z" fill="#18241d" stroke="#7dd957" stroke-width="3"/>' +
          '<path d="M36 22L44 13H76L84 22" stroke="#7dd957" stroke-width="2.5" stroke-linecap="round"/>' +
          '<path d="M27 46L39 39H81L93 46L87 65L72 70H48L33 65L27 46Z" fill="#d49b27" stroke="#f5c95d" stroke-width="2.5"/>' +
          '<path d="M36 48H84" stroke="#fff2b2" stroke-width="1.5" stroke-opacity="0.65"/>' +
          '<path d="M32 76L44 82H76L88 76" stroke="#7dd957" stroke-width="2.5"/>' +
          '<rect x="52" y="85" width="16" height="8" rx="2" fill="#0d1410" stroke="#7dd957" stroke-width="2"/>' +
        '</svg>' +
        '<p class="halo-loader-title">UNSC // JOHN-117</p>' +
        '<div class="halo-loader-bar"><span></span></div>' +
        '<p class="halo-loader-status">INICIALIZANDO ARCHIVO...</p>' +
      '</div>';

    document.body.prepend(loader);

    var hideLoader = function () {
      setTimeout(function () {
        loader.classList.add('is-hidden');
        setTimeout(function () {
          if (loader.parentNode) loader.parentNode.removeChild(loader);
        }, 450);
      }, 650);
    };

    if (document.readyState === 'complete') {
      hideLoader();
    } else {
      window.addEventListener('load', hideLoader);
      setTimeout(hideLoader, 2200);
    }
  }

  if (document.body) {
    initHaloLoader();
  } else {
    document.addEventListener('DOMContentLoaded', initHaloLoader);
  }
})();

document.addEventListener('DOMContentLoaded', function () {

  var navToggle = document.getElementById('navToggle');
  var siteNav = document.getElementById('primaryNav');

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    siteNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        siteNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  var spoilerButtons = document.querySelectorAll('.spoiler-toggle');

  spoilerButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var box = button.closest('.spoiler-box');
      var content = box ? box.querySelector('.spoiler-content') : null;
      if (!content) return;

      var revealed = content.classList.toggle('is-revealed');
      button.textContent = revealed ? 'Ocultar detalle' : 'Revelar detalle';
    });
  });

  var heroMedia = document.getElementById('heroMedia');
  var heroSlides = heroMedia ? heroMedia.querySelectorAll('[data-hero-slide]') : [];
  var heroDots = document.querySelectorAll('.hero-slide-dot');
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (heroSlides.length > 1 && !prefersReducedMotion) {
    var currentSlide = 0;
    var SLIDE_INTERVAL_MS = 5000;

    setInterval(function () {
      heroSlides[currentSlide].classList.remove('is-active');
      if (heroDots[currentSlide]) heroDots[currentSlide].classList.remove('is-active');

      currentSlide = (currentSlide + 1) % heroSlides.length;

      heroSlides[currentSlide].classList.add('is-active');
      if (heroDots[currentSlide]) heroDots[currentSlide].classList.add('is-active');
    }, SLIDE_INTERVAL_MS);
  }

  // Respaldo visual UNSC para imágenes faltantes en otros apartados
  function applyImageFallback(img) {
    if (img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = 'true';

    var label = img.getAttribute('alt') || 'Archivo UNSC';
    var wrapper = img.parentElement;
    if (!wrapper) return;

    img.style.display = 'none';
    var fallback = document.createElement('div');
    fallback.className = 'img-fallback-box';
    fallback.innerHTML =
      '<span class="img-fallback-tag">UNSC // ARCHIVE</span>' +
      '<span class="img-fallback-title"></span>';
    fallback.querySelector('.img-fallback-title').textContent = label;
    wrapper.appendChild(fallback);
  }

  document.querySelectorAll('img').forEach(function (img) {
    img.addEventListener('error', function () {
      applyImageFallback(img);
    });
    if (img.complete && img.naturalWidth === 0) {
      applyImageFallback(img);
    }
  });

  // Kirby Shimeji Mascot using kirby-hd/config/actions.json with throw physics, bounce, climb, sleep & dance
  var kirby = document.createElement('div');
  kirby.className = 'kirby-pet';
  kirby.title = 'Kirby (arrástrame y lánzame, o haz clic)';
  document.body.appendChild(kirby);

  var spriteBase = 'kirby-hd/classic/img/kirby-hd';
  var animConfig = {
    stand: [{ sprite: '/shime1.png', duration: 250 }],
    walk: [
      { sprite: '/shime1.png', duration: 6 },
      { sprite: '/shime2.png', duration: 6 },
      { sprite: '/shime1.png', duration: 6 },
      { sprite: '/shime3.png', duration: 6 }
    ],
    fall: [{ sprite: '/shime4.png', duration: 10 }],
    dragged: [{ sprite: '/shime5.png', duration: 10 }],
    sleep: [{ sprite: '/shime21.png', duration: 20 }],
    dance: [
      { sprite: '/shime18.png', duration: 6 },
      { sprite: '/shime19.png', duration: 6 }
    ],
    climb: [
      { sprite: '/shime14.png', duration: 8 },
      { sprite: '/shime12.png', duration: 8 },
      { sprite: '/shime13.png', duration: 8 }
    ]
  };

  fetch('kirby-hd/config/actions.json')
    .then(function (res) { return res.json(); })
    .then(function (actions) {
      var map = {
        '立つ': 'stand',
        '歩く': 'walk',
        '落ちる': 'fall',
        '掴まれる': 'dragged',
        '寝そべる': 'sleep',
        '跳ねる': 'dance',
        '壁を登る': 'climb'
      };
      actions.forEach(function (a) {
        var key = map[a.name];
        if (key && a.animations && a.animations[0] && a.animations[0].poses && a.animations[0].poses.length) {
          animConfig[key] = a.animations[0].poses;
        }
      });
    })
    .catch(function () { /* fallback to default poses if opened via file:// */ });

  var kX = 40;
  var kY = 0; // height above bottom (px)
  var kVx = 0; // px/sec
  var kVy = 0; // px/sec (positive = up)
  var kDir = 1; // 1 = right, -1 = left
  var kFrame = 0;
  var kFrameTimer = 0;
  var kState = 'walk'; // 'walk' | 'stand' | 'sleep' | 'dance' | 'climb'
  var kStateTimer = 0;
  var kClimbWall = 'left';
  var kHovered = false;
  var kDragging = false;
  var dragMoved = false;
  var dragOffsetX = 0;
  var dragOffsetY = 0;
  var lastPointerX = 0;
  var lastPointerY = 0;
  var lastPointerTime = 0;
  var throwVx = 0;
  var throwVy = 0;

  function setKirbyPose(pose) {
    if (!pose || !pose.sprite) return;
    kirby.style.backgroundImage = 'url("' + spriteBase + pose.sprite + '")';
  }

  function stepAnim(poses, dt, fallbackSec) {
    if (!poses || !poses.length) return;
    var currentPose = poses[kFrame % poses.length];
    var poseDurationSec = ((currentPose && currentPose.duration) ? currentPose.duration : 6) * 0.04;
    if (poseDurationSec <= 0) poseDurationSec = fallbackSec || 0.2;
    kFrameTimer += dt;
    if (kFrameTimer >= poseDurationSec) {
      kFrameTimer = 0;
      kFrame = (kFrame + 1) % poses.length;
      setKirbyPose(poses[kFrame]);
    }
  }

  setKirbyPose(animConfig.stand[0]);

  kirby.addEventListener('pointerenter', function () {
    kHovered = true;
    if (kState === 'sleep') kState = 'stand';
  });

  kirby.addEventListener('pointerleave', function () {
    kHovered = false;
  });

  kirby.addEventListener('pointerdown', function (e) {
    e.preventDefault();
    kDragging = true;
    dragMoved = false;
    kVx = 0;
    kVy = 0;
    throwVx = 0;
    throwVy = 0;
    kState = 'walk';
    kirby.classList.add('is-dragging');
    kirby.setPointerCapture(e.pointerId);
    var rect = kirby.getBoundingClientRect();
    dragOffsetX = e.clientX - rect.left;
    dragOffsetY = window.innerHeight - e.clientY - kY;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
    lastPointerTime = performance.now();
    setKirbyPose(animConfig.dragged[0]);
  });

  kirby.addEventListener('pointermove', function (e) {
    if (!kDragging) return;
    dragMoved = true;
    var now = performance.now();
    var pDt = Math.max(0.008, (now - lastPointerTime) / 1000);
    throwVx = Math.max(-1400, Math.min(1400, (e.clientX - lastPointerX) / pDt));
    throwVy = Math.max(-1400, Math.min(1400, (lastPointerY - e.clientY) / pDt));
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
    lastPointerTime = now;

    var maxX = Math.max(80, window.innerWidth - 76);
    var maxY = Math.max(80, window.innerHeight - 76);
    var nextX = Math.min(maxX, Math.max(4, e.clientX - dragOffsetX));
    if (nextX > kX + 1) kDir = 1;
    else if (nextX < kX - 1) kDir = -1;
    kX = nextX;
    kY = Math.min(maxY, Math.max(0, window.innerHeight - e.clientY - dragOffsetY));
    kirby.style.left = kX + 'px';
    kirby.style.bottom = kY + 'px';
    kirby.style.transform = kDir === 1 ? 'scaleX(-1)' : 'scaleX(1)';
  });

  function endDrag(e) {
    if (!kDragging) return;
    kDragging = false;
    kirby.classList.remove('is-dragging');
    if (kirby.hasPointerCapture(e.pointerId)) {
      kirby.releasePointerCapture(e.pointerId);
    }
    if (!dragMoved && kY <= 1) {
      kVy = 520;
    } else {
      kVx = throwVx * 0.85;
      kVy = throwVy * 0.85;
    }
  }

  kirby.addEventListener('pointerup', endDrag);
  kirby.addEventListener('pointercancel', endDrag);

  var lastTime = performance.now();
  function animateKirby(now) {
    var dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    var maxX = Math.max(80, window.innerWidth - 76);
    var maxY = Math.max(80, window.innerHeight - 76);

    if (!kDragging) {
      if (kState === 'climb') {
        kY += 65 * dt;
        kX = kClimbWall === 'left' ? 4 : maxX;
        kirby.style.left = kX + 'px';
        kirby.style.bottom = kY + 'px';
        kirby.style.transform = kClimbWall === 'left' ? 'scaleX(1)' : 'scaleX(-1)';
        stepAnim(animConfig.climb, dt, 0.25);

        if (kY >= Math.min(maxY, 260) || Math.random() < 0.004) {
          kState = 'walk';
          kVx = kClimbWall === 'left' ? 90 : -90;
          kVy = 120;
        }
      } else if (kY > 0 || Math.abs(kVx) > 8 || kVy !== 0) {
        // Airborne / bouncing physics
        kVy -= 1350 * dt;
        kX += kVx * dt;
        kY += kVy * dt;

        if (kX <= 4) {
          kX = 4;
          kVx = Math.abs(kVx) * 0.7;
          kDir = 1;
        } else if (kX >= maxX) {
          kX = maxX;
          kVx = -Math.abs(kVx) * 0.7;
          kDir = -1;
        }

        if (kY >= maxY) {
          kY = maxY;
          kVy = -Math.abs(kVy) * 0.6;
        }

        if (kY <= 0) {
          kY = 0;
          if (Math.abs(kVy) > 140) {
            kVy = Math.abs(kVy) * 0.52;
            kVx *= 0.82;
          } else {
            kVy = 0;
            kVx *= 0.85;
            if (Math.abs(kVx) < 12) kVx = 0;
          }
        }

        if (kVx > 5) kDir = 1;
        else if (kVx < -5) kDir = -1;

        kirby.style.left = kX + 'px';
        kirby.style.bottom = kY + 'px';
        kirby.style.transform = kDir === 1 ? 'scaleX(-1)' : 'scaleX(1)';
        setKirbyPose(animConfig.fall[0]);
      } else if (kHovered) {
        setKirbyPose(animConfig.stand[0]);
      } else {
        kStateTimer -= dt;
        if (kStateTimer <= 0) {
          var r = Math.random();
          if (r < 0.18) {
            kState = 'sleep';
            kStateTimer = 3.0 + Math.random() * 2.5;
            setKirbyPose(animConfig.sleep[0]);
          } else if (r < 0.36) {
            kState = 'dance';
            kStateTimer = 2.4 + Math.random() * 1.8;
            kFrame = 0;
          } else if (r < 0.48) {
            kState = 'stand';
            kStateTimer = 1.2 + Math.random() * 1.2;
            setKirbyPose(animConfig.stand[0]);
          } else {
            kState = 'walk';
            kStateTimer = 3.0 + Math.random() * 3.0;
          }
        }

        if (kState === 'sleep') {
          setKirbyPose(animConfig.sleep[0]);
        } else if (kState === 'dance') {
          stepAnim(animConfig.dance, dt, 0.2);
        } else if (kState === 'stand') {
          setKirbyPose(animConfig.stand[0]);
        } else {
          kX += kDir * 55 * dt;
          if (kX >= maxX) {
            kX = maxX;
            if (Math.random() < 0.45) {
              kState = 'climb';
              kClimbWall = 'right';
              kFrame = 0;
            } else {
              kDir = -1;
            }
          } else if (kX <= 8) {
            kX = 8;
            if (Math.random() < 0.45) {
              kState = 'climb';
              kClimbWall = 'left';
              kFrame = 0;
            } else {
              kDir = 1;
            }
          }
          kirby.style.left = kX + 'px';
          kirby.style.transform = kDir === 1 ? 'scaleX(-1)' : 'scaleX(1)';
          stepAnim(animConfig.walk, dt, 0.24);
        }
      }
    }

    requestAnimationFrame(animateKirby);
  }

  requestAnimationFrame(animateKirby);

});
