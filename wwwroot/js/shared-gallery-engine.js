/* Shared Siddhi Hospital image strip and full-screen viewer. */
(function () {
    "use strict";
    function ensureViewer() {
        let viewer = document.getElementById("sharedImageViewer");
        if (viewer) return viewer;
        viewer = document.createElement("div");
        viewer.id = "sharedImageViewer";
        viewer.className = "shared-image-viewer";
        viewer.setAttribute("aria-hidden", "true");
        viewer.innerHTML = `<button class="shared-viewer-close" type="button" aria-label="Close image viewer">×</button>
      <button class="shared-viewer-prev" type="button" aria-label="Previous image">‹</button>
      <figure><img alt=""><figcaption></figcaption></figure>
      <button class="shared-viewer-next" type="button" aria-label="Next image">›</button>
      <span class="shared-viewer-count"></span>`;
        document.body.appendChild(viewer);
        let images = [], index = 0;
        const img = viewer.querySelector("img"), caption = viewer.querySelector("figcaption"), count = viewer.querySelector(".shared-viewer-count");
        function show(i) { index = (i + images.length) % images.length; img.src = images[index].src; img.alt = images[index].alt; caption.textContent = images[index].alt; count.textContent = `${index + 1} / ${images.length}`; }
        function close() { viewer.classList.remove("is-open"); viewer.setAttribute("aria-hidden", "true"); document.body.classList.remove("shared-viewer-open"); }
        viewer.querySelector(".shared-viewer-close").addEventListener("click", close);
        viewer.querySelector(".shared-viewer-prev").addEventListener("click", () => show(index - 1));
        viewer.querySelector(".shared-viewer-next").addEventListener("click", () => show(index + 1));
        document.addEventListener("keydown", e => { if (!viewer.classList.contains("is-open")) return; if (e.key === "Escape") close(); if (e.key === "ArrowLeft") show(index - 1); if (e.key === "ArrowRight") show(index + 1); });
        viewer.open = (list, start) => { images = list; show(start); viewer.classList.add("is-open"); viewer.setAttribute("aria-hidden", "false"); document.body.classList.add("shared-viewer-open"); };
        return viewer;
    }

    window.SiddhiGalleryViewer = {
        open(items, startIndex) {
            const viewerImages = items.map(item => ({
                src: item.largeUrl,
                alt: item.caption
            }));

            ensureViewer().open(viewerImages, startIndex);
        }
    };

    window.SiddhiGalleryEngine = {
        open(images, startIndex) {
            const list = images.map(item => ({
                src: item.largeUrl || item.src || item.thumbnailUrl,
                alt: item.caption || item.alt || ""
            }));

            ensureViewer().open(list, startIndex);
        },
        render(host, paths, label) {
            host.replaceChildren();
            if (!paths || !paths.length) { host.textContent = "Photographs will be added soon."; return; }
            const main = document.createElement("button"); main.type = "button"; main.className = "facility-main-photo";
            const mainImg = document.createElement("img"); mainImg.src = paths[0]; mainImg.alt = label; main.appendChild(mainImg); host.appendChild(main);
            const strip = document.createElement("div"); strip.className = "facility-photo-strip"; host.appendChild(strip);
            const list = paths.map((src, i) => ({ src, alt: `${label} – photograph ${i + 1}` }));

            function select(i) { mainImg.src = paths[i]; mainImg.alt = list[i].alt; strip.querySelectorAll("button").forEach((b, j) => b.setAttribute("aria-pressed", String(i === j))); }
            paths.forEach((src, i) => {
                const b = document.createElement("button"); b.type = "button"; b.className = "facility-photo-thumb"; b.setAttribute("aria-label", `Show photograph ${i + 1}`); b.setAttribute("aria-pressed", String(i === 0));
                const im = document.createElement("img"); im.src = src; im.alt = ""; im.loading = "lazy"; b.appendChild(im); b.addEventListener("click", () => select(i)); strip.appendChild(b);
            });
            main.addEventListener("click", () => ensureViewer().open(list, paths.indexOf(mainImg.getAttribute("src")) >= 0 ? paths.indexOf(mainImg.getAttribute("src")) : 0));
        }
    };
})();