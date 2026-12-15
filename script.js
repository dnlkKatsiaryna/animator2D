(function () {
  var root = document.getElementById("works");
  var items = [];
  var rows = [];
  var list = [];   // flat list of works, same order as the tiles

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function buildFrame(w, i) {
    var frame = el("div", "frame");
    frame.style.background = w.bg || "#000";

    if (w.poster) {
      var img = el("img");
      img.alt = w.title;
      img.decoding = "async";
      img.loading = i < 2 ? "eager" : "lazy";
      img.fetchPriority = i < 2 ? "high" : "auto";
      img.src = w.poster;
      frame.appendChild(img);
    }
    if (w.video) {
      var video = el("video");
      video.muted = true;
      video.defaultMuted = true;
      video.loop = true;
      video.playsInline = true;
      video.setAttribute("playsinline", "");
      video.setAttribute("muted", "");
      video.preload = "none";
      video.dataset.src = w.video;
      video.setAttribute("aria-label", w.title);
      if (w.poster) video.poster = w.poster;
      frame.appendChild(video);
      video.addEventListener("playing", function () {
        var img = frame.querySelector("img");
        if (img) img.style.display = "none";
      });
    }
    if (w.zoom) {
      frame.style.setProperty("--zoom", w.zoom);
      frame.style.setProperty("--zoom-origin", w.zoomOrigin || "50% 50%");
    }

    if (w.rive && w.rive.src) {
      frame.dataset.rive = "1";
      if (w.rive.hint) frame.appendChild(el("span", "badge", w.rive.hint));
    }
    return frame;
  }

  // Shared visibility tracking for video and Rive.
  var activeMedia = new Map();
  var visibleFrames = new Set();
  function syncMedia(frame) {
    var media = activeMedia.get(frame);
    if (!media) return;
    var shouldPlay = !document.hidden && visibleFrames.has(frame) && !frame.closest("[hidden]");
    if (shouldPlay === media.playing) return;
    media.playing = shouldPlay;
    if (shouldPlay) media.play(); else media.pause();
  }
  var visibility = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) visibleFrames.add(e.target);
      else visibleFrames.delete(e.target);
      syncMedia(e.target);
    });
  });
  document.addEventListener("visibilitychange", function () {
    activeMedia.forEach(function (_, frame) { syncMedia(frame); });
  });
  function mountVideo(frame) {
    var video = frame.querySelector("video");
    if (!video) return;
    video.src = video.dataset.src;
    video.preload = "auto";
    activeMedia.set(frame, {
      playing: false,
      play: function () { video.play().catch(function () {
        var media = activeMedia.get(frame);
        if (media) media.playing = false;
      }); },
      pause: function () { video.pause(); }
    });
    syncMedia(frame);
  }

  // ----- Rive: load near the viewport, pause when off-screen -----
  function mountRive(frame, w) {
    if (!window.rive) return; // runtime not loaded, keep poster
    var canvas = document.createElement("canvas");
    var r = new rive.Rive({
      src: w.rive.src,
      canvas: canvas,
      artboard: w.rive.artboard,
      stateMachines: w.rive.stateMachine,
      autoplay: true,
      layout: new rive.Layout({ fit: w.rive.fit === "cover" ? rive.Fit.Cover : rive.Fit.Contain, alignment: rive.Alignment.Center }),
      onLoad: function () {
        frame.insertBefore(canvas, frame.firstChild);
        r.resizeDrawingSurfaceToCanvas();
        if (window.ResizeObserver) {
          new ResizeObserver(function () {
            if (frame.clientWidth && frame.clientHeight) r.resizeDrawingSurfaceToCanvas();
          }).observe(frame);
        }
        activeMedia.set(frame, {
          playing: true,
          play: function () { r.play(); },
          pause: function () { r.pause(); }
        });
        syncMedia(frame);
        var poster = frame.querySelector("img");
        if (poster) poster.style.display = "none";

        // click / tap fires a trigger input of the state machine
        if (w.rive.onClick) {
          var inputs = r.stateMachineInputs(w.rive.stateMachine) || [];
          var trig = inputs.filter(function (i) { return i.name === w.rive.onClick; })[0];
          if (trig && trig.fire) {
            canvas.style.cursor = "pointer";
            canvas.addEventListener("click", function () { trig.fire(); });
          }
        }
      },
      onLoadError: function () { /* poster stays as fallback */ }
    });
    window.addEventListener("resize", function () { r.resizeDrawingSurfaceToCanvas(); });


  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      if (e.target.dataset.rive) mountRive(e.target, list[e.target.dataset.idx]);
      else mountVideo(e.target);
    });
  }, { rootMargin: "300px" });

  // ----- render -----
  window.WORK_ROWS.forEach(function (row) {
    var rowEl = el("div", "work-row");
    rowEl.style.setProperty("--columns", Math.max(2, row.length));
    root.appendChild(rowEl);
    rows.push(rowEl);
    row.forEach(function (w) {
      var i = list.push(w) - 1;

      var item = el("figure", "item");
      item.dataset.type = w.type;

      var frame = buildFrame(w, i);
      frame.dataset.idx = i;
      item.appendChild(frame);

      var cap = el("figcaption", "cap");
      cap.appendChild(el("span", "", w.title));
      cap.appendChild(el("span", "tag", w.type === "rive" ? "Rive" + (w.action ? " (" + w.action + ")" : "") : "Spine"));
      item.appendChild(cap);

      rowEl.appendChild(item);
      items.push(item);
      if (frame.dataset.rive || w.video) {
        visibility.observe(frame);
        io.observe(frame);
      }
    });
  });

  // ----- filter -----
  var buttons = document.querySelectorAll(".filters button");
  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.dataset.filter;
      buttons.forEach(function (x) { x.classList.toggle("active", x === b); });
      items.forEach(function (it) { it.hidden = !(f === "all" || it.dataset.type === f); });
      rows.forEach(function (rowEl) {
        var visible = rowEl.querySelectorAll(".item:not([hidden])").length;
        rowEl.hidden = visible === 0;
        rowEl.style.setProperty("--columns", Math.max(2, visible));
      });
      activeMedia.forEach(function (_, frame) { syncMedia(frame); });
      document.querySelector(".work").scrollTo({ top: 0 });
    });
  });
})();
