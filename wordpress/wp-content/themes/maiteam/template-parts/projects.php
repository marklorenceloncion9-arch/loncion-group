<?php
/**
 * Projects — night path scene.
 * Edit the $projects list below. Each project is a card; click opens the zoom view with its description.
 * 'image' is optional (cards without one show a text tile).
 */
$projects = array(
    array(
        'kind'  => 'web',
        'label' => 'Web',
        'title' => 'ES CityVet',
        'text'  => 'Staff sign-in for the El Salvador City Veterinary Office clinic dashboard.',
        'description' => 'This project is our capstone project in El Salvador City veterinary care. We started this in 3rd year, 2nd semester, for our group project.',
        'image' => maiteam_theme_img('projects/es-cityvet-web.png'),
        'alt'   => 'ES CityVet staff sign-in on the web',
    ),
    array(
        'kind'  => 'mobile',
        'label' => 'Mobile',
        'title' => 'Alagang Elsalvet',
        'text'  => 'A phone sign-in for pet owners. Alaga mo, Atiman Ko!',
        'description' => 'This is the mobile application of our El Salvador City veterinary care system, for animal owners to monitor their pets and book an appointment.',
        'image' => maiteam_theme_img('projects/alagang-elsalvet-mobile.jpg'),
        'alt'   => 'Alagang Elsalvet sign-in on mobile',
    ),
    array(
        // NEW PROJECT: change the title/text/description. Add 'image' => maiteam_theme_img('projects/your-file.png') when you have a screenshot.
        'kind'  => 'soon',
        'label' => 'Web',
        'title' => 'New Project',
        'text'  => 'Add your new project name and a short line here.',
        'description' => 'Write the story of your new project here.',
    ),
    array(
        'kind'  => 'soon',
        'label' => 'Next',
        'title' => 'More to come',
        'text'  => 'Another project is on the way.',
        'description' => 'We are learning and planning to explore the IT industry, and we want to create a free game using Unity soon.',
    ),
);

$arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
?>

<section class="mai-projects mai-night" id="mai-projects">

    <div class="mai-projects-heading">
        <p class="mai-eyebrow">SELECTED WORK</p>
        <h2>PROJECTS</h2>
        <p class="mai-subtitle">The same care, built for the browser and the phone.</p>
        <button type="button" class="mai-night-switch" id="mai-night-switch">💡 Turn on the lights</button>
    </div>

    <div class="nstage" id="np-stage">
        <div class="nph ndark"></div><div class="nph nlit"></div>
        <div class="nbl" style="--x:42.5%;--y:19%;--s:13cqw"></div>
        <div class="nbl" style="--x:57.4%;--y:34%;--s:8cqw"></div>
        <div class="nbl" style="--x:64%;--y:41%;--s:5.5cqw"></div>
        <div class="nbl" style="--x:67.5%;--y:44.8%;--s:4.5cqw"></div>
        <div class="nbl" style="--x:69.6%;--y:47%;--s:4cqw"></div>
        <div class="nmafia" aria-hidden="true">
            <svg viewBox="0 0 160 400" aria-hidden="true">
   <defs>
    <linearGradient id="np-rim" gradientUnits="userSpaceOnUse" x1="55" x2="150"><stop offset="0" stop-color="#040506"/><stop offset=".55" stop-color="#08090c"/><stop offset=".88" stop-color="#2b2924"/><stop offset="1" stop-color="#5b5446"/></linearGradient>
    <filter id="np-soft"><feGaussianBlur stdDeviation=".6"/></filter>
   </defs>
   <ellipse cx="96" cy="396" rx="46" ry="5" fill="#000" opacity=".55" filter="url(#np-soft)"/>
   <!-- legs + shoes -->
   <path d="M80 250h22l-1 134H81z M101 250h22l1 134h-23z" fill="url(#np-rim)"/>
   <path d="M78 382h26l4 12H76z M100 382h26l8 12h-34z" fill="#030405" stroke="url(#np-rim)" stroke-width=".8"/>
   <!-- coat -->
   <path d="M86 80h26l14 16 4 84 8 78H62l8-78 4-84z" fill="url(#np-rim)" stroke="url(#np-rim)" stroke-width=".8"/>
   <path d="M98 84l8 60 6-58z" fill="#0d0e12"/><path d="M104 90l2 40-2 3-2-3z" fill="#4a0f14"/>
   <!-- back arm (hand in pocket) -->
   <path d="M70 98l-4 70 12 6 6-74z" fill="#06070a"/>
   <!-- head -->
   <g id="np-head">
    <rect x="94" y="72" width="13" height="14" fill="#0e0d0d"/>
    <path d="M86 58c0-12 8-18 17-17 8 1 14 7 14 14l1 6 4 3-5 2 1 5-4 3-4 4c-8 4-18-1-20-9z" fill="url(#np-rim)" stroke="url(#np-rim)" stroke-width=".8"/>
    <path d="M118 62l7 4-6 2z" fill="#6a5c4a" opacity=".6"/>
    <circle cx="113" cy="71" r="1" id="np-mouth" fill="none"/>
    <ellipse cx="102" cy="45" rx="35" ry="6.5" transform="rotate(-5 102 45)" fill="#050607" stroke="url(#np-rim)" stroke-width=".8"/>
    <path d="M80 44c1-22 12-30 24-29 11 1 21 10 22 28-14 5-32 6-46 1z" fill="url(#np-rim)" stroke="url(#np-rim)" stroke-width=".8"/>
    <path d="M80 42c14 5 32 4 46 0l1 4c-15 5-33 5-47 0z" fill="#1a1112"/>
   </g>
   <!-- front arm + cigarette -->
   <g id="np-ua"><path d="M88 100l14 0 3 50-17 0z" fill="url(#np-rim)" stroke="url(#np-rim)" stroke-width=".8"/>
    <g id="np-fa"><path d="M89 150h15l-2 56h-12z" fill="url(#np-rim)" stroke="url(#np-rim)" stroke-width=".8"/>
     <ellipse cx="95" cy="209" rx="6" ry="7" fill="#2a2018"/>
     <rect x="80" y="206.8" width="15" height="2.6" rx="1.2" fill="#d9d4c4"/><circle id="np-ember" cx="79.5" cy="208" r="1.9" fill="#ff6a1f"/>
    </g></g>
  </svg>
        </div>
        <canvas class="nsmoke" id="np-smoke"></canvas>
    </div>

    <div class="mai-night-cards" id="mai-night-cards">
        <?php foreach ($projects as $index => $project) : ?>
            <button
                type="button"
                class="mai-night-card is-<?php echo esc_attr($project['kind']); ?>"
                data-index="<?php echo esc_attr($index); ?>"
                data-label="<?php echo esc_attr($project['label']); ?>"
                data-title="<?php echo esc_attr($project['title']); ?>"
                data-description="<?php echo esc_attr($project['description']); ?>"
                aria-label="<?php echo esc_attr($project['title']); ?>"
            >
                <?php if (!empty($project['image'])) : ?>
                    <span class="mai-project-shot">
                        <img src="<?php echo esc_url($project['image']); ?>" alt="<?php echo esc_attr($project['alt']); ?>">
                    </span>
                    <span class="mai-project-caption">
                        <span><?php echo esc_html($project['label']); ?></span>
                        <strong><?php echo esc_html($project['title']); ?></strong>
                    </span>
                <?php else : ?>
                    <span class="mai-project-coming">
                        <span class="mai-eyebrow"><?php echo esc_html($project['label']); ?></span>
                        <strong><?php echo esc_html($project['title']); ?></strong>
                        <span><?php echo esc_html($project['text']); ?></span>
                    </span>
                <?php endif; ?>
            </button>
        <?php endforeach; ?>
    </div>

    <div class="mai-project-zoom" hidden>
        <button type="button" class="mai-project-zoom-backdrop" aria-label="Close project"></button>
        <button type="button" class="mai-project-arrow is-prev" data-zoom-step="-1" aria-label="Previous project">
            <?php echo $arrow; ?>
        </button>
        <div class="mai-project-zoom-frame"></div>
        <button type="button" class="mai-project-arrow is-next" data-zoom-step="1" aria-label="Next project">
            <?php echo str_replace('M14.5 5.5 8 12l6.5 6.5', 'M9.5 5.5 16 12l-6.5 6.5', $arrow); ?>
        </button>
    </div>

</section>

<style id="mai-night-css">
@property --k1{syntax:'<number>';inherits:false;initial-value:0}
@property --k2{syntax:'<number>';inherits:false;initial-value:0}
@property --k3{syntax:'<number>';inherits:false;initial-value:0}
@property --k4{syntax:'<number>';inherits:false;initial-value:0}
@property --k5{syntax:'<number>';inherits:false;initial-value:0}
@property --k6{syntax:'<number>';inherits:false;initial-value:0}
@property --k7{syntax:'<number>';inherits:false;initial-value:0}
@property --k8{syntax:'<number>';inherits:false;initial-value:0}
.nstage{container-type:inline-size;position:relative;width:100vw;max-width:1500px;margin:6px 0 0 calc(50% - min(50vw,750px));aspect-ratio:3/2;-webkit-mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent);mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent)}
.nstage .nph{position:absolute;inset:0;background:url(<?php echo esc_url(maiteam_theme_img('night-path.jpg')); ?>) center/100% 100% no-repeat}
.nstage .ndark{filter:brightness(.2) saturate(.55) contrast(1.15) hue-rotate(-6deg)}
.nstage .nlit{
 -webkit-mask-image:
  radial-gradient(circle at 42.5% 19%,#000,rgba(0,0,0,.75) calc(var(--k1)*100cqw*.4),transparent calc(var(--k1)*100cqw)),
  radial-gradient(circle at 42% 86%,#000,rgba(0,0,0,.7) calc(var(--k2)*100cqw*.4),transparent calc(var(--k2)*100cqw)),
  radial-gradient(circle at 57.4% 34%,#000,rgba(0,0,0,.75) calc(var(--k3)*100cqw*.4),transparent calc(var(--k3)*100cqw)),
  radial-gradient(circle at 68% 74%,#000,rgba(0,0,0,.7) calc(var(--k4)*100cqw*.4),transparent calc(var(--k4)*100cqw)),
  radial-gradient(circle at 64% 41%,#000,rgba(0,0,0,.75) calc(var(--k5)*100cqw*.4),transparent calc(var(--k5)*100cqw)),
  radial-gradient(circle at 67.5% 44.8%,#000,rgba(0,0,0,.75) calc(var(--k6)*100cqw*.4),transparent calc(var(--k6)*100cqw)),
  radial-gradient(circle at 69.6% 47%,#000,rgba(0,0,0,.75) calc(var(--k7)*100cqw*.4),transparent calc(var(--k7)*100cqw)),
  radial-gradient(circle at 73% 58%,#000,rgba(0,0,0,.7) calc(var(--k8)*100cqw*.4),transparent calc(var(--k8)*100cqw));
 mask-image:
  radial-gradient(circle at 42.5% 19%,#000,rgba(0,0,0,.75) calc(var(--k1)*100cqw*.4),transparent calc(var(--k1)*100cqw)),
  radial-gradient(circle at 42% 86%,#000,rgba(0,0,0,.7) calc(var(--k2)*100cqw*.4),transparent calc(var(--k2)*100cqw)),
  radial-gradient(circle at 57.4% 34%,#000,rgba(0,0,0,.75) calc(var(--k3)*100cqw*.4),transparent calc(var(--k3)*100cqw)),
  radial-gradient(circle at 68% 74%,#000,rgba(0,0,0,.7) calc(var(--k4)*100cqw*.4),transparent calc(var(--k4)*100cqw)),
  radial-gradient(circle at 64% 41%,#000,rgba(0,0,0,.75) calc(var(--k5)*100cqw*.4),transparent calc(var(--k5)*100cqw)),
  radial-gradient(circle at 67.5% 44.8%,#000,rgba(0,0,0,.75) calc(var(--k6)*100cqw*.4),transparent calc(var(--k6)*100cqw)),
  radial-gradient(circle at 69.6% 47%,#000,rgba(0,0,0,.75) calc(var(--k7)*100cqw*.4),transparent calc(var(--k7)*100cqw)),
  radial-gradient(circle at 73% 58%,#000,rgba(0,0,0,.7) calc(var(--k8)*100cqw*.4),transparent calc(var(--k8)*100cqw));
 transition:--k1 2.6s ease,--k2 3s ease,--k3 2.6s ease,--k4 3s ease,--k5 2.6s ease,--k6 2.6s ease,--k7 2.6s ease,--k8 3s ease}
.nstage.l1 .nlit{--k1:.22;--k2:.36}.nstage.l2 .nlit{--k3:.15;--k4:.17}.nstage.l3 .nlit{--k5:.09}.nstage.l4 .nlit{--k6:.07}.nstage.l5 .nlit{--k7:.06;--k8:.1}
.nstage::before,.nstage::after{content:"";position:absolute;left:0;right:0;z-index:3;pointer-events:none}
.nstage::before{top:0;height:14%;background:linear-gradient(var(--mai-night-bg),transparent)}
.nstage::after{bottom:0;height:22%;background:linear-gradient(transparent,var(--mai-night-bg))}
/* bulb bloom */
.nbl{position:absolute;width:var(--s);aspect-ratio:1;left:calc(var(--x) - var(--s)/2);top:calc(var(--y) - var(--s)/2);border-radius:50%;opacity:0;z-index:2;pointer-events:none;mix-blend-mode:screen;
 background:radial-gradient(circle,#fff 0 6%,rgba(255,248,215,.75) 12%,rgba(255,240,190,.22) 38%,transparent 68%),
 linear-gradient(0deg,transparent 46%,rgba(255,255,255,.55) 50%,transparent 54%),linear-gradient(90deg,transparent 47%,rgba(255,255,255,.35) 50%,transparent 53%)}
.nbl.on{animation:np-flick 1.3s forwards}
@keyframes np-flick{0%{opacity:0}8%{opacity:.9}16%{opacity:.05}30%{opacity:1}40%{opacity:.25}55%{opacity:.9}70%,100%{opacity:1}}
/* mafia */
.nmafia{position:absolute;z-index:4;left:calc(25% - 4.2cqw);bottom:11%;width:8.4cqw;aspect-ratio:160/400;filter:brightness(.7);transition:filter 2.2s}
.nstage.l1 .nmafia{filter:brightness(2.1) contrast(1.05)}
.nmafia svg{width:100%;height:100%;overflow:visible}
.nsmoke{position:absolute;inset:0;width:100%;height:100%;z-index:5;pointer-events:none;mix-blend-mode:screen}

/* ===== Night Path projects (scoped to .mai-night) ===== */
.mai-night{--mai-night-bg:#08090d;overflow:hidden;position:relative}
.mai-night .mai-projects-heading{position:relative;z-index:6;margin-bottom:0}
.mai-night-switch{margin-top:22px;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.07);color:#fff;padding:11px 26px;border-radius:40px;cursor:pointer;font-size:15px;font-family:inherit;transition:.4s}
.mai-night-switch:hover{background:rgba(255,255,255,.18)}
.mai-night.is-lit .mai-night-switch{border-color:#ffe6a0;box-shadow:0 0 22px rgba(255,230,160,.4)}
.mai-night-cards{position:relative;z-index:6;display:grid;grid-template-columns:repeat(4,1fr);gap:26px;max-width:1180px;margin:-7vw auto 0;padding:0 0 10px}
.mai-night-card{display:flex;flex-direction:column;margin:0;padding:0;border:0;background:transparent;color:#fff;text-align:left;cursor:pointer;opacity:0;pointer-events:none;transform:translateY(26px) scale(.96);filter:blur(7px);transition:opacity 1.8s ease,transform 1.8s ease,filter 1.8s ease}
.mai-night-card.is-shown{opacity:1;pointer-events:auto;transform:none;filter:none}
.mai-night-card .mai-project-shot,.mai-night-card .mai-project-coming{height:auto;aspect-ratio:16/10;border-radius:20px;box-shadow:0 0 40px rgba(255,236,180,.12),0 14px 34px rgba(0,0,0,.7)}
.mai-night-card.is-mobile .mai-project-shot img{height:100%;width:auto}
.mai-night-card .mai-project-coming{gap:6px;padding:12px}
.mai-night-card .mai-project-coming strong{font-size:clamp(20px,2.2vw,28px)}
.mai-night-card .mai-project-coming span:last-child{font-size:12px;max-width:200px;line-height:1.4}
.mai-night-card .mai-project-caption{margin-top:12px}
.mai-night-card .mai-project-caption strong{font-size:21px}
@media(max-width:900px){.mai-night-cards{grid-template-columns:1fr 1fr}}
@media(max-width:520px){.mai-night-cards{grid-template-columns:1fr;margin-top:-4vw}}
@media(prefers-reduced-motion:reduce){.mai-night *{transition-duration:.01s!important;animation-duration:.01s!important}}

</style>
<script id="mai-night-js">
/* Night Path projects: lamps, project reveal, smoking mafia, zoom view */
(function () {
    "use strict";

    if (window.__maiNightInit) {
        return;
    }

    window.__maiNightInit = true;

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

</script>
