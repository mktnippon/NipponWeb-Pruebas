// Galerías NIPPON / SUBIE PLANET / NITECSO
// Detecta las fotografías numeradas y precarga las imágenes vecinas para que Next/Previous respondan rápido.
document.addEventListener('DOMContentLoaded', async () => {
  const sections = document.querySelectorAll('[data-album]');

  for (const section of sections) {
    const name = section.dataset.album;
    const image = section.querySelector('.album-image');
    const empty = section.querySelector('.album-empty');
    const count = section.querySelector('.album-count');
    const indexLabel = section.querySelector('.album-index');
    const previous = section.querySelector('.album-prev');
    const next = section.querySelector('.album-next');

    // Detecta archivos consecutivos por lotes, evitando hasta 100 peticiones HEAD en serie.
    const photos = [];
    const batchSize = 8;
    let foundGap = false;

    for (let start = 1; start <= 100 && !foundGap; start += batchSize) {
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
    }

    if (!photos.length) {
      count.textContent = '0 / 0';
      previous.disabled = true;
      next.disabled = true;
      continue;
    }

    let current = 0;
    let requestToken = 0;
    const imageCache = new Map();

    const preload = src => {
      if (!src || imageCache.has(src)) return imageCache.get(src);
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

      // Mantiene una caché pequeña por álbum para no consumir memoria innecesaria.
      if (imageCache.size > 5) {
        const oldest = imageCache.keys().next().value;
        if (oldest !== photos[current]) imageCache.delete(oldest);
      }
      return entry;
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

      // Si la imagen ya está en memoria, el cambio es inmediato.
      if (entry.image.complete && entry.image.naturalWidth > 0) {
        image.src = src;
        image.hidden = false;
        empty.hidden = true;
      } else {
        image.classList.add('is-loading');
        await entry.ready;
        if (token !== requestToken) return;
        image.src = src;
        image.hidden = false;
        empty.hidden = true;
      }

      image.classList.remove('is-loading');
      count.textContent = `${String(current + 1).padStart(2, '0')} / ${String(photos.length).padStart(2, '0')}`;
      indexLabel.textContent = String(current + 1).padStart(2, '0');
      previous.disabled = photos.length < 2;
      next.disabled = photos.length < 2;

      // Deja listas las dos fotografías siguientes antes de que el usuario las solicite.
      preloadNeighbors();
    };

    previous.addEventListener('click', () => {
      current = (current - 1 + photos.length) % photos.length;
      show();
    });
    next.addEventListener('click', () => {
      current = (current + 1) % photos.length;
      show();
    });

    show();
  }
});
