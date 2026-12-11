// Galerías NIPPON / SUBIE PLANET / NITECSO
// Muestra la primera foto inmediatamente y busca el resto en segundo plano.
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-album]').forEach(section => {
    const name = section.dataset.album;
    const image = section.querySelector('.album-image');
    const empty = section.querySelector('.album-empty');
    const count = section.querySelector('.album-count');
    const indexLabel = section.querySelector('.album-index');
    const previous = section.querySelector('.album-prev');
    const next = section.querySelector('.album-next');

    const photos = [`album/${name}/1.webp`];
    let current = 0;
    let requestToken = 0;
    let discoveryFinished = false;
    const imageCache = new Map();

    const revealFirstPhoto = () => {
      image.hidden = false;
      empty.hidden = true;
      image.classList.remove('is-loading');
      count.textContent = '01 / …';
      indexLabel.textContent = '01';
    };

    // La primera imagen empieza a descargarse de inmediato, sin esperar a contar el álbum.
    image.loading = 'eager';
    image.decoding = 'async';
    image.fetchPriority = 'high';
    image.src = photos[0];
    image.classList.add('is-loading');

    image.addEventListener('load', revealFirstPhoto, { once: true });
    image.addEventListener('error', () => {
      image.hidden = true;
      empty.hidden = false;
      empty.innerHTML = 'Próximamente, fotografías de ' + name.replace('-', ' ').toUpperCase() +
        '.<br><small>Agregá las imágenes en <b>album/' + name +
        '/</b> con nombres 1.webp, 2.webp, 3.webp...</small>';
      count.textContent = '0 / 0';
      image.classList.remove('is-loading');
    }, { once: true });

    const preload = src => {
      if (imageCache.has(src)) return imageCache.get(src);
      const preloaded = new Image();
      preloaded.decoding = 'async';
      preloaded.src = src;
      const ready = typeof preloaded.decode === 'function'
        ? preloaded.decode().catch(() => undefined)
        : new Promise(resolve => {
            if (preloaded.complete) return resolve();
            preloaded.onload = resolve;
            preloaded.onerror = resolve;
          });
      const entry = { image: preloaded, ready };
      imageCache.set(src, entry);
      if (imageCache.size > 5) {
        const oldest = imageCache.keys().next().value;
        if (oldest !== photos[current]) imageCache.delete(oldest);
      }
      return entry;
    };

    const updateControls = () => {
      count.textContent = `${String(current + 1).padStart(2, '0')} / ${discoveryFinished ? String(photos.length).padStart(2, '0') : '…'}`;
      indexLabel.textContent = String(current + 1).padStart(2, '0');
      previous.disabled = photos.length < 2;
      next.disabled = photos.length < 2;
    };

    const preloadNeighbors = () => {
      if (photos.length < 2) return;
      preload(photos[(current + 1) % photos.length]);
      preload(photos[(current - 1 + photos.length) % photos.length]);
    };

    const show = async () => {
      const token = ++requestToken;
      const src = photos[current];
      const entry = preload(src);

      if (entry.image.complete && entry.image.naturalWidth > 0) {
        image.src = src;
        image.hidden = false;
        empty.hidden = true;
      } else {
        image.classList.add('is-loading');
        await entry.ready;
        if (token !== requestToken || !entry.image.naturalWidth) return;
        image.src = src;
        image.hidden = false;
        empty.hidden = true;
      }

      image.classList.remove('is-loading');
      updateControls();
      preloadNeighbors();
    };

    previous.addEventListener('click', () => {
      if (photos.length < 2) return;
      current = (current - 1 + photos.length) % photos.length;
      show();
    });
    next.addEventListener('click', () => {
      if (photos.length < 2) return;
      current = (current + 1) % photos.length;
      show();
    });

    // Conteo progresivo en segundo plano: la galería ya está visible mientras se buscan más fotos.
    (async () => {
      const batchSize = 8;
      let foundGap = false;

      for (let start = 2; start <= 100 && !foundGap; start += batchSize) {
        const numbers = Array.from(
          { length: Math.min(batchSize, 101 - start) },
          (_, i) => start + i
        );

        const results = await Promise.all(numbers.map(async number => {
          const src = `album/${name}/${number}.webp`;
          try {
            const response = await fetch(src, { method: 'HEAD', cache: 'force-cache' });
            return { number, src, exists: response.ok };
          } catch (_) {
            return { number, src, exists: false };
          }
        }));

        for (const result of results.sort((a, b) => a.number - b.number)) {
          if (!result.exists) {
            foundGap = true;
            break;
          }
          photos.push(result.src);
        }

        if (photos.length > 1) {
          updateControls();
          preloadNeighbors();
        }
      }

      discoveryFinished = true;
      updateControls();
      preloadNeighbors();
    })();
  });
});
