/* =========================================================
   Projects — scroll-driven 3D card stack
   Pairs with: template-parts/projects-stack.php + assets/css/projects-stack.css

   How it works
   - The section is tall; a sticky "pin" stays on screen while you scroll through it.
   - Scroll position -> a continuous progress number p (0 .. N-1). p = 1.5 means
     "halfway between project 2 and project 3".
   - Every card gets a depth d from p. d = 0 is the front, d = 1 is right behind it, etc.
     Depth drives scale, vertical offset, translateZ and shading.
   - A card that has just been in front "rotates through": it steps aside, drops to the
     back depth while clear of the deck (so you never see it pop through the others),
     then glides back in behind the stack. Cards behind advance one slot at the same time.
   - p is eased in requestAnimationFrame so wheel clicks never look steppy.
   ========================================================= */
   (function () {
    "use strict";

    var section = document.getElementById("mai-projects");

    if (!section || !section.classList.contains("mai-stack")) {
        return;
    }

    var pin = section.querySelector(".mai-stack-pin");
    var deck = section.querySelector(".mai-stack-deck");
    var cards = [].slice.call(section.querySelectorAll(".mai-stack-card"));
    var dots = [].slice.call(section.querySelectorAll(".mai-stack-dot"));
    var countEl = section.querySelector(".mai-stack-count strong");
    var N = cards.length;

    /* the CSS "-js" class is added by an inline script; without it we stay a plain list */
    if (!pin || !deck || N < 2 || !document.documentElement.classList.contains("mai-stack-js")) {
        return;
    }

    /* ---- settings you can tweak ---- */
    var SMOOTHING = 9;        /* higher = snappier follow of the scroll, lower = floatier */
    /* settle on a card when scrolling stops. Turn off with data-snap="off" on the <section> */
    function snapEnabled() { return section.getAttribute("data-snap") !== "off"; }
    var SNAP_DELAY = 130;     /* ms of no scrolling before snapping */
    var VISIBLE = 3;          /* how many cards stay visible behind the front one */
    var DWELL = 0.12;         /* must match --ms-dwell-n (12) in the CSS */

    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var peek = 26, swing = 900, step = 600;
    var target = 0, shown = 0, raf = 0, lastT = 0, lastY = window.pageYOffset, dir = 1, snapTimer = 0;
    var active = -1;
    var shades = cards.map(function (c) { return c.querySelector(".mai-stack-shade"); });
    var rings = cards.map(function (c) { return c.querySelector(".mai-stack-ring"); });

    function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

    function smooth(a, b, x) {
        x = clamp((x - a) / (b - a), 0, 1);
        return x * x * (3 - 2 * x);
    }

    /* ---------- layout measuring ---------- */
    function measure() {
        var peekVar = parseFloat(getComputedStyle(section).getPropertyValue("--ms-peek"));
        var pinH = pin.offsetHeight;

        peek = peekVar || 26;
        swing = deck.offsetWidth * 1.08 + 30;   /* far enough that the card clears the deck completely */
        step = Math.max(1, (section.offsetHeight - pinH - DWELL * pinH) / (N - 1));
    }

    function sectionTop() {
        return section.getBoundingClientRect().top + window.pageYOffset;
    }

    function readScroll() {
        var y = -section.getBoundingClientRect().top;
        target = clamp(y / step, 0, N - 1);
    }

    /* ---------- the stack maths ---------- */
    function place(i, p) {
        /* u = how far card i is past being the front card, wrapped to 0..N */
        var u = (((p - i) % N) + N) % N;
        var d, out = 0;

        if (u < 1) {
            /* leaving: out 0 -> 1 -> 0 is the sideways arc; depth drops to the back while out is 1 */
            out = smooth(0, 0.32, u) * (1 - smooth(0.56, 1, u));
            d = (N - 1) * smooth(0.22, 0.56, u);
        } else {
            /* waiting: simply moves one slot closer to the front per project of scroll */
            d = N - u;
        }

        var dv = Math.min(d, VISIBLE);                           /* geometry stops stacking past VISIBLE */
        var fade = 1 - clamp((d - VISIBLE) / 0.8, 0, 1);         /* cards deeper than that fade out */
        var scale = 1 - dv * 0.055;
        var x = out * swing;
        var y = -dv * peek;
        var z = -dv * 34 + out * 110;
        var ry = -out * 26;
        var rz = out * 5;

        var card = cards[i];

        card.style.transform =
            "translate3d(" + x.toFixed(2) + "px," + y.toFixed(2) + "px," + z.toFixed(2) + "px) " +
            "rotateY(" + ry.toFixed(2) + "deg) rotateZ(" + rz.toFixed(2) + "deg) " +
            "scale(" + scale.toFixed(4) + ")";
        card.style.opacity = fade.toFixed(3);
        card.style.zIndex = String(Math.round((N - d) * 100));

        shades[i].style.opacity = (Math.min(d, VISIBLE) * 0.2).toFixed(3);
        rings[i].style.opacity = clamp(1 - d * 1.4, 0, 1).toFixed(3);

        return d;
    }

    function render(p) {
        var nearest = 0, best = 99;

        for (var i = 0; i < N; i++) {
            var d = place(i, p);

            if (d < best) { best = d; nearest = i; }
        }

        if (nearest !== active) {
            setActive(nearest);
        }
    }

    function setActive(index) {
        active = index;

        cards.forEach(function (card, i) {
            var on = i === index;
            card.classList.toggle("is-active", on);
            card.setAttribute("aria-hidden", on ? "false" : "true");
        });

        dots.forEach(function (dot, i) {
            dot.classList.toggle("is-active", i === index);

            if (i === index) {
                dot.setAttribute("aria-current", "true");
            } else {
                dot.removeAttribute("aria-current");
            }
        });

        if (countEl) {
            countEl.textContent = (index + 1 < 10 ? "0" : "") + (index + 1);
        }
    }

    /* ---------- animation loop (only runs while something is moving) ---------- */
    function tick(now) {
        var dt = Math.min(0.05, (now - lastT) / 1000 || 0.016);
        lastT = now;

        var k = reduceMotion ? 1 : 1 - Math.exp(-dt * SMOOTHING);
        shown += (target - shown) * k;

        if (Math.abs(target - shown) < 0.0004) {
            shown = target;
            raf = 0;
        } else {
            raf = requestAnimationFrame(tick);
        }

        render(shown);
        updateLamps(shown);
        section.classList.toggle("is-started", shown > 0.04);
    }

    function kick() {
        if (!raf) {
            lastT = performance.now();
            raf = requestAnimationFrame(tick);
        }
    }

    /* ---------- scrolling ---------- */
    function scrollToProgress(p) {
        window.scrollTo({
            top: sectionTop() + clamp(p, 0, N - 1) * step,
            behavior: "smooth"
        });
    }

    function snapNow() {
        /* only while we are inside the pinned part of the section and between two cards */
        if (target <= 0.001 || target >= N - 1 - 0.001) { return; }

        var base = Math.floor(target);
        var frac = target - base;

        if (frac < 0.003) { return; }

        /* nudge in the direction the user was scrolling, so a small scroll still moves on */
        var goal;

        if (dir > 0) {
            goal = frac < 0.06 ? base : base + 1;
        } else {
            goal = frac > 0.94 ? base + 1 : base;
        }

        scrollToProgress(goal);
    }

    function onScroll() {
        var y = window.pageYOffset;

        if (y !== lastY) {
            dir = y > lastY ? 1 : -1;
            lastY = y;
        }

        readScroll();
        kick();

        if (snapEnabled()) {
            clearTimeout(snapTimer);
            snapTimer = setTimeout(snapNow, SNAP_DELAY);
        }
    }

    function onResize() {
        measure();
        readScroll();
        shown = target;
        render(shown);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("load", onResize);

    /* click a dot, or a card peeking out behind, to bring it to the front */
    dots.forEach(function (dot) {
        dot.addEventListener("click", function () {
            scrollToProgress(Number(dot.getAttribute("data-go")));
        });
    });

    cards.forEach(function (card, i) {
        card.addEventListener("click", function () {
            if (i !== active) { scrollToProgress(i); }
        });
    });


    /* ---------- night scene: lamps light up as you move through the projects ---------- */
    var stage = section.querySelector("#np-stage");
    var lightBtn = section.querySelector("#mai-night-switch");
    var blooms = stage ? [].slice.call(stage.querySelectorAll(".nbl")) : [];
    var forced = false, level = -1;

    function setLevel(n) {
        if (!stage || n === level) { return; }

        for (var i = 1; i <= blooms.length; i++) {
            var on = i <= n;
            stage.classList.toggle("l" + i, on);
            blooms[i - 1].classList.toggle("on", on);
        }

        level = n;
        section.classList.toggle("is-lit", n >= blooms.length);
    }

    function updateLamps(p) {
        var byScroll = 1 + Math.floor(clamp(p / (N - 1), 0, 1) * (blooms.length - 0.001));
        setLevel(forced ? blooms.length : byScroll);
    }

    if (lightBtn) {
        lightBtn.addEventListener("click", function () {
            forced = !forced;
            lightBtn.textContent = forced ? "\uD83C\uDF19 Back to scroll lights" : "\uD83D\uDCA1 Turn on the lights";
            updateLamps(shown);
        });
    }

    if (stage) {
/* ---------- smoking mafia (9s cycle) ---------- */
    var ua = document.getElementById("np-ua");
    var fa = document.getElementById("np-fa");
    var head = document.getElementById("np-head");
    var ember = document.getElementById("np-ember");
    var mouth = document.getElementById("np-mouth");
    var cv = document.getElementById("np-smoke");

    if (ua && fa && head && ember && mouth && cv) {
        var cx = cv.getContext("2d");
        var P = [];
        var last = performance.now();
        var T = 9000;

        var ss = function (a, b, t) {
            t = Math.max(0, Math.min(1, (t - a) / (b - a)));
            return t * t * (3 - 2 * t);
        };

        var sizeCanvas = function () {
            var r = stage.getBoundingClientRect();
            cv.width = r.width;
            cv.height = r.height;
        };

        var center = function (el, sr) {
            var r = el.getBoundingClientRect();
            return { x: r.left + r.width / 2 - sr.left, y: r.top + r.height / 2 - sr.top };
        };

        var spawn = function (p, k, spd, dx) {
            P.push({
                x: p.x, y: p.y,
                vx: dx + (Math.random() - 0.5) * spd * 0.6,
                vy: -spd * (0.6 + Math.random() * 0.6),
                r: k * (0.6 + Math.random() * 0.5),
                life: 0, max: 3200 + Math.random() * 2200, g: k
            });
        };

        sizeCanvas();
        window.addEventListener("resize", sizeCanvas);

        var frame = function (now) {
            var dt = Math.min(50, now - last);
            last = now;

            var t = (now % T) / T;
            var raise = ss(0.28, 0.42, t) * (1 - ss(0.62, 0.76, t));
            var drag = ss(0.44, 0.52, t) * (1 - ss(0.58, 0.62, t));

            ua.setAttribute("transform", "rotate(" + (-70 * raise + 2) + " 95 104)");
            fa.setAttribute("transform", "rotate(" + (-15 + 233 * raise) + " 95 152)");
            head.setAttribute("transform", "rotate(" + (-4 * raise) + " 100 80)");
            ember.setAttribute("fill", drag > 0.05 ? "#ffb04a" : "#ff5a18");
            ember.setAttribute("r", 1.9 + drag * 1.2);

            var sr = cv.getBoundingClientRect();
            var e = center(ember, sr);
            var m = center(mouth, sr);
            var w = sr.width / 1000;

            if (Math.random() < dt / 55) {
                spawn(e, 2.2 * w, 0.012 * sr.width / 10, 0);
            }

            if (t > 0.64 && t < 0.8 && Math.random() < dt / 22) {
                spawn(m, 3.6 * w, 0.02 * sr.width / 10, 0.012 * sr.width / 10);
            }

            cx.clearRect(0, 0, cv.width, cv.height);

            for (var i = P.length - 1; i >= 0; i--) {
                var q = P[i];
                q.life += dt;
                var u = q.life / q.max;

                if (u >= 1) { P.splice(i, 1); continue; }

                q.x += q.vx * dt * 0.012 + Math.sin(q.life / 600 + i) * 0.03;
                q.y += q.vy * dt * 0.012;
                q.vx *= 0.998;
                q.r += dt * 0.0005 * q.g;

                var al = Math.sin(Math.PI * Math.min(1, u * 1.15)) * 0.2;
                var g = cx.createRadialGradient(q.x, q.y, 0, q.x, q.y, q.r);
                g.addColorStop(0, "rgba(225,220,208," + al + ")");
                g.addColorStop(1, "rgba(225,220,208,0)");
                cx.fillStyle = g;
                cx.beginPath();
                cx.arc(q.x, q.y, q.r, 0, 6.3);
                cx.fill();
            }

            requestAnimationFrame(frame);
        };

        requestAnimationFrame(frame);
    }

        }

    /* ---------- go ---------- */
    section.classList.add("is-ready");
    measure();
    readScroll();
    shown = target;
    render(shown);
    updateLamps(shown);
    section.classList.toggle("is-started", shown > 0.04);
})();
/* =========================================================
   Projects — scroll-driven 3D card stack
   Pairs with: template-parts/projects-stack.php + assets/css/projects-stack.css

   How it works
   - The section is tall; a sticky "pin" stays on screen while you scroll through it.
   - Scroll position -> a continuous progress number p (0 .. N-1). p = 1.5 means
     "halfway between project 2 and project 3".
   - Every card gets a depth d from p. d = 0 is the front, d = 1 is right behind it, etc.
     Depth drives scale, vertical offset, translateZ and shading.
   - A card that has just been in front "rotates through": it steps aside, drops to the
     back depth while clear of the deck (so you never see it pop through the others),
     then glides back in behind the stack. Cards behind advance one slot at the same time.
   - p is eased in requestAnimationFrame so wheel clicks never look steppy.
   ========================================================= */
   (function () {
    "use strict";

    var section = document.getElementById("mai-projects");

    if (!section || !section.classList.contains("mai-stack")) {
        return;
    }

    var pin = section.querySelector(".mai-stack-pin");
    var deck = section.querySelector(".mai-stack-deck");
    var cards = [].slice.call(section.querySelectorAll(".mai-stack-card"));
    var dots = [].slice.call(section.querySelectorAll(".mai-stack-dot"));
    var countEl = section.querySelector(".mai-stack-count strong");
    var N = cards.length;

    /* the CSS "-js" class is added by an inline script; without it we stay a plain list */
    if (!pin || !deck || N < 2 || !document.documentElement.classList.contains("mai-stack-js")) {
        return;
    }

    /* ---- settings you can tweak ---- */
    var SMOOTHING = 9;        /* higher = snappier follow of the scroll, lower = floatier */
    /* settle on a card when scrolling stops. Turn off with data-snap="off" on the <section> */
    function snapEnabled() { return section.getAttribute("data-snap") !== "off"; }
    var SNAP_DELAY = 130;     /* ms of no scrolling before snapping */
    var VISIBLE = 3;          /* how many cards stay visible behind the front one */
    var DWELL = 0.12;         /* must match --ms-dwell-n (12) in the CSS */

    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var peek = 26, swing = 900, step = 600;
    var target = 0, shown = 0, raf = 0, lastT = 0, lastY = window.pageYOffset, dir = 1, snapTimer = 0;
    var active = -1;
    var shades = cards.map(function (c) { return c.querySelector(".mai-stack-shade"); });
    var rings = cards.map(function (c) { return c.querySelector(".mai-stack-ring"); });

    function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

    function smooth(a, b, x) {
        x = clamp((x - a) / (b - a), 0, 1);
        return x * x * (3 - 2 * x);
    }

    /* ---------- layout measuring ---------- */
    function measure() {
        var peekVar = parseFloat(getComputedStyle(section).getPropertyValue("--ms-peek"));
        var pinH = pin.offsetHeight;

        peek = peekVar || 26;
        swing = deck.offsetWidth * 1.08 + 30;   /* far enough that the card clears the deck completely */
        step = Math.max(1, (section.offsetHeight - pinH - DWELL * pinH) / (N - 1));
    }

    function sectionTop() {
        return section.getBoundingClientRect().top + window.pageYOffset;
    }

    function readScroll() {
        var y = -section.getBoundingClientRect().top;
        target = clamp(y / step, 0, N - 1);
    }

    /* ---------- the stack maths ---------- */
    function place(i, p) {
        /* u = how far card i is past being the front card, wrapped to 0..N */
        var u = (((p - i) % N) + N) % N;
        var d, out = 0;

        if (u < 1) {
            /* leaving: out 0 -> 1 -> 0 is the sideways arc; depth drops to the back while out is 1 */
            out = smooth(0, 0.32, u) * (1 - smooth(0.56, 1, u));
            d = (N - 1) * smooth(0.22, 0.56, u);
        } else {
            /* waiting: simply moves one slot closer to the front per project of scroll */
            d = N - u;
        }

        var dv = Math.min(d, VISIBLE);                           /* geometry stops stacking past VISIBLE */
        var fade = 1 - clamp((d - VISIBLE) / 0.8, 0, 1);         /* cards deeper than that fade out */
        var scale = 1 - dv * 0.055;
        var x = out * swing;
        var y = -dv * peek;
        var z = -dv * 34 + out * 110;
        var ry = -out * 26;
        var rz = out * 5;

        var card = cards[i];

        card.style.transform =
            "translate3d(" + x.toFixed(2) + "px," + y.toFixed(2) + "px," + z.toFixed(2) + "px) " +
            "rotateY(" + ry.toFixed(2) + "deg) rotateZ(" + rz.toFixed(2) + "deg) " +
            "scale(" + scale.toFixed(4) + ")";
        card.style.opacity = fade.toFixed(3);
        card.style.zIndex = String(Math.round((N - d) * 100));

        shades[i].style.opacity = (Math.min(d, VISIBLE) * 0.2).toFixed(3);
        rings[i].style.opacity = clamp(1 - d * 1.4, 0, 1).toFixed(3);

        return d;
    }

    function render(p) {
        var nearest = 0, best = 99;

        for (var i = 0; i < N; i++) {
            var d = place(i, p);

            if (d < best) { best = d; nearest = i; }
        }

        if (nearest !== active) {
            setActive(nearest);
        }
    }

    function setActive(index) {
        active = index;

        cards.forEach(function (card, i) {
            var on = i === index;
            card.classList.toggle("is-active", on);
            card.setAttribute("aria-hidden", on ? "false" : "true");
        });

        dots.forEach(function (dot, i) {
            dot.classList.toggle("is-active", i === index);

            if (i === index) {
                dot.setAttribute("aria-current", "true");
            } else {
                dot.removeAttribute("aria-current");
            }
        });

        if (countEl) {
            countEl.textContent = (index + 1 < 10 ? "0" : "") + (index + 1);
        }
    }

    /* ---------- animation loop (only runs while something is moving) ---------- */
    function tick(now) {
        var dt = Math.min(0.05, (now - lastT) / 1000 || 0.016);
        lastT = now;

        var k = reduceMotion ? 1 : 1 - Math.exp(-dt * SMOOTHING);
        shown += (target - shown) * k;

        if (Math.abs(target - shown) < 0.0004) {
            shown = target;
            raf = 0;
        } else {
            raf = requestAnimationFrame(tick);
        }

        render(shown);
        updateLamps(shown);
        section.classList.toggle("is-started", shown > 0.04);
    }

    function kick() {
        if (!raf) {
            lastT = performance.now();
            raf = requestAnimationFrame(tick);
        }
    }

    /* ---------- scrolling ---------- */
    function scrollToProgress(p) {
        window.scrollTo({
            top: sectionTop() + clamp(p, 0, N - 1) * step,
            behavior: "smooth"
        });
    }

    function snapNow() {
        /* only while we are inside the pinned part of the section and between two cards */
        if (target <= 0.001 || target >= N - 1 - 0.001) { return; }

        var base = Math.floor(target);
        var frac = target - base;

        if (frac < 0.003) { return; }

        /* nudge in the direction the user was scrolling, so a small scroll still moves on */
        var goal;

        if (dir > 0) {
            goal = frac < 0.06 ? base : base + 1;
        } else {
            goal = frac > 0.94 ? base + 1 : base;
        }

        scrollToProgress(goal);
    }

    function onScroll() {
        var y = window.pageYOffset;

        if (y !== lastY) {
            dir = y > lastY ? 1 : -1;
            lastY = y;
        }

        readScroll();
        kick();

        if (snapEnabled()) {
            clearTimeout(snapTimer);
            snapTimer = setTimeout(snapNow, SNAP_DELAY);
        }
    }

    function onResize() {
        measure();
        readScroll();
        shown = target;
        render(shown);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("load", onResize);

    /* click a dot, or a card peeking out behind, to bring it to the front */
    dots.forEach(function (dot) {
        dot.addEventListener("click", function () {
            scrollToProgress(Number(dot.getAttribute("data-go")));
        });
    });

    cards.forEach(function (card, i) {
        card.addEventListener("click", function () {
            if (i !== active) { scrollToProgress(i); }
        });
    });


    /* ---------- night scene: lamps light up as you move through the projects ---------- */
    var stage = section.querySelector("#np-stage");
    var lightBtn = section.querySelector("#mai-night-switch");
    var blooms = stage ? [].slice.call(stage.querySelectorAll(".nbl")) : [];
    var forced = false, level = -1;

    function setLevel(n) {
        if (!stage || n === level) { return; }

        for (var i = 1; i <= blooms.length; i++) {
            var on = i <= n;
            stage.classList.toggle("l" + i, on);
            blooms[i - 1].classList.toggle("on", on);
        }

        level = n;
        section.classList.toggle("is-lit", n >= blooms.length);
    }

    function updateLamps(p) {
        var byScroll = 1 + Math.floor(clamp(p / (N - 1), 0, 1) * (blooms.length - 0.001));
        setLevel(forced ? blooms.length : byScroll);
    }

    if (lightBtn) {
        lightBtn.addEventListener("click", function () {
            forced = !forced;
            lightBtn.textContent = forced ? "\uD83C\uDF19 Back to scroll lights" : "\uD83D\uDCA1 Turn on the lights";
            updateLamps(shown);
        });
    }

    if (stage) {
/* ---------- smoking mafia (9s cycle) ---------- */
    var ua = document.getElementById("np-ua");
    var fa = document.getElementById("np-fa");
    var head = document.getElementById("np-head");
    var ember = document.getElementById("np-ember");
    var mouth = document.getElementById("np-mouth");
    var cv = document.getElementById("np-smoke");

    if (ua && fa && head && ember && mouth && cv) {
        var cx = cv.getContext("2d");
        var P = [];
        var last = performance.now();
        var T = 9000;

        var ss = function (a, b, t) {
            t = Math.max(0, Math.min(1, (t - a) / (b - a)));
            return t * t * (3 - 2 * t);
        };

        var sizeCanvas = function () {
            var r = stage.getBoundingClientRect();
            cv.width = r.width;
            cv.height = r.height;
        };

        var center = function (el, sr) {
            var r = el.getBoundingClientRect();
            return { x: r.left + r.width / 2 - sr.left, y: r.top + r.height / 2 - sr.top };
        };

        var spawn = function (p, k, spd, dx) {
            P.push({
                x: p.x, y: p.y,
                vx: dx + (Math.random() - 0.5) * spd * 0.6,
                vy: -spd * (0.6 + Math.random() * 0.6),
                r: k * (0.6 + Math.random() * 0.5),
                life: 0, max: 3200 + Math.random() * 2200, g: k
            });
        };

        sizeCanvas();
        window.addEventListener("resize", sizeCanvas);

        var frame = function (now) {
            var dt = Math.min(50, now - last);
            last = now;

            var t = (now % T) / T;
            var raise = ss(0.28, 0.42, t) * (1 - ss(0.62, 0.76, t));
            var drag = ss(0.44, 0.52, t) * (1 - ss(0.58, 0.62, t));

            ua.setAttribute("transform", "rotate(" + (-70 * raise + 2) + " 95 104)");
            fa.setAttribute("transform", "rotate(" + (-15 + 233 * raise) + " 95 152)");
            head.setAttribute("transform", "rotate(" + (-4 * raise) + " 100 80)");
            ember.setAttribute("fill", drag > 0.05 ? "#ffb04a" : "#ff5a18");
            ember.setAttribute("r", 1.9 + drag * 1.2);

            var sr = cv.getBoundingClientRect();
            var e = center(ember, sr);
            var m = center(mouth, sr);
            var w = sr.width / 1000;

            if (Math.random() < dt / 55) {
                spawn(e, 2.2 * w, 0.012 * sr.width / 10, 0);
            }

            if (t > 0.64 && t < 0.8 && Math.random() < dt / 22) {
                spawn(m, 3.6 * w, 0.02 * sr.width / 10, 0.012 * sr.width / 10);
            }

            cx.clearRect(0, 0, cv.width, cv.height);

            for (var i = P.length - 1; i >= 0; i--) {
                var q = P[i];
                q.life += dt;
                var u = q.life / q.max;

                if (u >= 1) { P.splice(i, 1); continue; }

                q.x += q.vx * dt * 0.012 + Math.sin(q.life / 600 + i) * 0.03;
                q.y += q.vy * dt * 0.012;
                q.vx *= 0.998;
                q.r += dt * 0.0005 * q.g;

                var al = Math.sin(Math.PI * Math.min(1, u * 1.15)) * 0.2;
                var g = cx.createRadialGradient(q.x, q.y, 0, q.x, q.y, q.r);
                g.addColorStop(0, "rgba(225,220,208," + al + ")");
                g.addColorStop(1, "rgba(225,220,208,0)");
                cx.fillStyle = g;
                cx.beginPath();
                cx.arc(q.x, q.y, q.r, 0, 6.3);
                cx.fill();
            }

            requestAnimationFrame(frame);
        };

        requestAnimationFrame(frame);
    }

        }

    /* ---------- go ---------- */
    section.classList.add("is-ready");
    measure();
    readScroll();
    shown = target;
    render(shown);
    updateLamps(shown);
    section.classList.toggle("is-started", shown > 0.04);
})();
