/* Night Path projects: lamps, project reveal, smoking mafia, zoom view */
(function () {
    "use strict";

    var section = document.getElementById("mai-projects");
    var stage = document.getElementById("np-stage");
    var btn = document.getElementById("mai-night-switch");

    if (!section || !stage || !btn) {
        return;
    }

    var blooms = [].slice.call(stage.querySelectorAll(".nbl"));
    var cards = [].slice.call(section.querySelectorAll(".mai-night-card"));
    var timers = [];
    var isOn = false;

    function lightsOn() {
        isOn = true;
        section.classList.add("is-lit");
        btn.textContent = "\uD83C\uDF19 Turn off the lights";

        blooms.forEach(function (bloom, i) {
            timers.push(setTimeout(function () {          /* lamp 1 -> last, slowly */
                stage.classList.add("l" + (i + 1));
                bloom.classList.add("on");
            }, i * 1300));
        });

        var start = blooms.length * 1300 + 1200;

        cards.forEach(function (card, i) {
            timers.push(setTimeout(function () {          /* project 1 -> last, slowly */
                card.classList.add("is-shown");
            }, start + i * 1300));
        });
    }

    function lightsOff() {
        isOn = false;
        section.classList.remove("is-lit");
        btn.textContent = "\uD83D\uDCA1 Turn on the lights";
        timers.forEach(clearTimeout);
        timers = [];

        for (var i = 1; i <= 5; i++) {
            stage.classList.remove("l" + i);
        }

        blooms.forEach(function (b) { b.classList.remove("on"); });
        cards.forEach(function (c) { c.classList.remove("is-shown"); });
    }

    btn.addEventListener("click", function () {
        if (isOn) { lightsOff(); } else { lightsOn(); }
    });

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

    /* ---------- zoom view (click a project) ---------- */
    var zoom = section.querySelector(".mai-project-zoom");
    var frameEl = zoom ? zoom.querySelector(".mai-project-zoom-frame") : null;
    var current = 0;

    function fillZoom() {
        var card = cards[current];
        var visual = card ? card.querySelector(".mai-project-shot, .mai-project-coming") : null;

        if (!frameEl || !visual) { return; }

        frameEl.classList.remove("is-switching");
        void frameEl.offsetWidth;
        frameEl.classList.add("is-switching");
        frameEl.innerHTML = "";
        frameEl.appendChild(visual.cloneNode(true));

        var aside = document.createElement("aside");
        var eyebrow = document.createElement("p");
        var title = document.createElement("h3");
        var body = document.createElement("p");

        aside.className = "mai-project-description";
        eyebrow.className = "mai-eyebrow";
        body.className = "mai-project-description-body";
        eyebrow.textContent = card.getAttribute("data-label") || "";
        title.textContent = card.getAttribute("data-title") || "";
        body.textContent = card.getAttribute("data-description") || "";
        aside.appendChild(eyebrow);
        aside.appendChild(title);
        aside.appendChild(body);
        frameEl.appendChild(aside);
    }

    function step(dir) {
        zoom.dataset.dir = dir > 0 ? "next" : "prev";
        current = (current + dir + cards.length) % cards.length;
        fillZoom();
    }

    function closeZoom() {
        if (!zoom) { return; }
        zoom.hidden = true;
        document.body.classList.remove("mai-project-zoomed");
    }

    if (zoom) {
        cards.forEach(function (card) {
            card.addEventListener("click", function () {
                current = Number(card.getAttribute("data-index"));
                zoom.hidden = false;
                document.body.classList.add("mai-project-zoomed");
                fillZoom();
            });
        });

        [].slice.call(zoom.querySelectorAll("[data-zoom-step]")).forEach(function (button) {
            button.addEventListener("click", function () {
                step(Number(button.getAttribute("data-zoom-step")));
            });
        });

        var backdrop = zoom.querySelector(".mai-project-zoom-backdrop");

        if (backdrop) { backdrop.addEventListener("click", closeZoom); }

        document.addEventListener("keydown", function (event) {
            if (zoom.hidden) { return; }
            if (event.key === "Escape") { closeZoom(); }
            if (event.key === "ArrowRight") { step(1); }
            if (event.key === "ArrowLeft") { step(-1); }
        });
    }
})();
