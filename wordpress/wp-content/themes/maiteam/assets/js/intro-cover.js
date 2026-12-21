/*
 * MAITEAM intro cover
 *
 * Every scroll gesture is one step:
 *   1-7   the mafia hat bounces onto M-A-I-T-E-A-M, each letter turns white
 *   8     "WE ARE" appears above MAITEAM (centred)
 *   9     MAITEAM + hat fly up to the header, CREATIVITY (photo 1 behind)
 *   10    INNOVATION (photo 2 behind)
 *   11    AND EXCELLENCE (photo 3 behind)
 *   12    the three words fly into their place in the home heading
 * Scrolling up goes back one step at a time.
 */
(function () {
    const headerWord = document.getElementById("mai-logo-word");
    const headerHat = headerWord ? headerWord.querySelector(".mai-logo-hat") : null;

    // puts the hat on the last M of the header logo (same maths as the intro)
    function placeHeaderHat() {
        if (!headerWord || !headerHat) return;

        const hl = Array.prototype.slice.call(headerWord.querySelectorAll(":scope > span"));
        if (!hl.length) return;

        const w = headerWord.getBoundingClientRect();
        const first = hl[0].getBoundingClientRect();
        const last = hl[hl.length - 1].getBoundingClientRect();
        const hatW = first.width * 1.15;
        const hatH = hatW * 120 / 220;

        headerHat.style.width = hatW + "px";
        headerHat.style.left = (last.left - w.left + last.width / 2 - hatW / 2) + "px";
        headerHat.style.top = (last.top + last.height * 0.09 - w.top - hatH * 0.9) + "px";
    }

    function showHeaderHat(show) {
        if (headerHat) headerHat.classList.toggle("is-shown", show);
    }

    const cover = document.getElementById("maiteam-cover");
    const loader = document.getElementById("maiteam-loader");
    const stage = document.getElementById("mt-stage");
    const hat = document.getElementById("mt-hat");
    const weare = document.getElementById("mt-weare");

    // pages without the cover (member pages): hat sits in the header right away
    if (!cover || !loader || !stage || !hat) {
        placeHeaderHat();
        showHeaderHat(true);
        window.addEventListener("load", placeHeaderHat);
        window.addEventListener("resize", placeHeaderHat);
        return;
    }

    if (cover.dataset.initialized === "true") return;
    cover.dataset.initialized = "true";

    const letters = Array.prototype.slice.call(stage.querySelectorAll(".mt-word span"));
    const bigs = Array.prototype.slice.call(cover.querySelectorAll(".mt-big"));
    const bgs = Array.prototype.slice.call(cover.querySelectorAll(".mt-bg"));
    const total = letters.length;                 // 7 letters
    const weareStep = total + 1;                  // 8
    const firstWordStep = total + 2;              // 9
    const groupOf = [0, 1, 2, 2];                 // CREATIVITY | INNOVATION | AND + EXCELLENCE
    const groupCount = 3;
    const lastWordStep = total + 1 + groupCount;  // 11
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let step = 0;
    let ready = false;
    let lifted = false;
    let animating = false;
    let flown = false;
    let pos = { x: 0, y: 0 };

    let wheelConsumed = false;
    let holdUntil = 0;
    let holdScroll = false;   // swallow the tail of the last scroll so the page doesn't drift
    let lastWheelTime = 0;
    let upGestures = 0;
    let lastUpTime = 0;
    let touchStartY = 0;

    const gestureDelay = 350;

    cover.style.pointerEvents = "auto";

    function lockPage() {
        document.documentElement.style.overflow = "hidden";
        document.body.style.overflow = "hidden";
    }

    function unlockPage() {
        document.documentElement.style.overflow = "";
        document.body.style.overflow = "";
    }

    function lock(ms) {
        animating = true;
        setTimeout(function () {
            animating = false;
        }, reduceMotion ? 0 : ms);
    }

    // ---------- hat ----------
    function sizeHat() {
        const w = letters[0].getBoundingClientRect().width;
        const hatW = Math.round(w * 1.15);
        cover.style.setProperty("--mt-hat-w", hatW + "px");
        cover.style.setProperty("--mt-hat-h", Math.round(hatW * 120 / 220) + "px");
    }

    // top-left position so the hat sits on top of letter i
    function targetFor(i) {
        const s = stage.getBoundingClientRect();
        const r = letters[i].getBoundingClientRect();
        const hw = hat.offsetWidth;
        const hh = hat.offsetHeight;
        return {
            x: r.left - s.left + r.width / 2 - hw / 2,
            y: r.top + r.height * 0.09 - s.top - hh * 0.9
        };
    }

    function parkedPos() {
        const t = targetFor(0);
        return { x: t.x - hat.offsetWidth * 1.6, y: t.y - hat.offsetHeight * 1.4 };
    }

    function place(p) {
        pos = p;
        hat.style.transform = "translate(" + p.x + "px," + p.y + "px)";
    }

    function finish(anim, cb) {
        anim.onfinish = function () {
            anim.cancel();
            cb();
        };
    }

    function hopTo(target, isLast, done) {
        const hh = hat.offsetHeight;
        const from = pos;
        const dur = reduceMotion ? 0 : 430;
        const apex = Math.min(from.y, target.y) - hh * 0.7;

        const hop = hat.animate([
            { transform: "translate(" + from.x + "px," + from.y + "px) rotate(-8deg)", easing: "cubic-bezier(.2,.7,.4,1)" },
            { transform: "translate(" + ((from.x + target.x) / 2) + "px," + apex + "px) rotate(10deg)", offset: 0.5, easing: "cubic-bezier(.6,0,.9,.4)" },
            { transform: "translate(" + target.x + "px," + target.y + "px) rotate(0deg)" }
        ], { duration: dur, fill: "forwards" });

        finish(hop, function () {
            place(target);
            done(isLast);
        });
    }

    function squash(isLast, cb) {
        const p = pos;
        const hh = hat.offsetHeight;
        const sq = hat.animate([
            { transform: "translate(" + p.x + "px," + p.y + "px) scale(1,1)" },
            { transform: "translate(" + p.x + "px," + (p.y + hh * 0.06) + "px) scale(1.08,.88)", offset: 0.35 },
            { transform: "translate(" + p.x + "px," + p.y + "px) scale(1,1) rotate(" + (isLast ? "-6deg" : "0deg") + ")" }
        ], { duration: reduceMotion ? 0 : (isLast ? 420 : 160), easing: "ease-out", fill: "forwards" });

        finish(sq, function () {
            // the hat stops on the last M, tipped a little
            hat.style.transform = "translate(" + p.x + "px," + p.y + "px)" + (isLast ? " rotate(-6deg)" : "");
            cb();
        });
    }

    function bounceForward() {
        const index = step;
        const isLast = index === total - 1;
        animating = true;
        hat.style.opacity = 1;

        hopTo(targetFor(index), isLast, function () {
            letters[index].classList.remove("is-hit");
            void letters[index].offsetWidth;
            letters[index].classList.add("is-lit", "is-hit");
            squash(isLast, function () {
                step = index + 1;
                animating = false;
            });
        });
    }

    function bounceBack() {
        const leaving = step - 1;
        animating = true;
        letters[leaving].classList.remove("is-lit", "is-hit");

        if (leaving === 0) {
            const p = parkedPos();
            const back = hat.animate([
                { transform: hat.style.transform || "translate(" + pos.x + "px," + pos.y + "px)" },
                { transform: "translate(" + p.x + "px," + p.y + "px) rotate(-20deg)" }
            ], { duration: reduceMotion ? 0 : 450, easing: "ease-in", fill: "forwards" });

            finish(back, function () {
                place(p);
                step = 0;
                animating = false;
            });
            return;
        }

        hopTo(targetFor(leaving - 1), false, function () {
            squash(false, function () {
                step = leaving;
                animating = false;
            });
        });
    }

    // ---------- MAITEAM flies up to the header ----------
    function flyStage() {
        if (flown) return;

        const word = stage.querySelector(".mt-word");
        const wr = word.getBoundingClientRect();
        const sr = stage.getBoundingClientRect();
        const lr = headerWord ? headerWord.getBoundingClientRect() : null;
        if (!lr) return;

        const scale = lr.width / wr.width;
        stage.style.transformOrigin = (wr.left - sr.left) + "px " + (wr.top - sr.top) + "px";
        stage.style.transform =
            "translate(" + (lr.left - wr.left) + "px," + (lr.top - wr.top) + "px) scale(" + scale + ")";
        flown = true;
    }

    function unflyStage() {
        if (!flown) return;
        stage.style.transform = "";
        flown = false;
    }

    // paints the cover for a given step (used going forward and back)
    function applyState(s) {
        const wordIndex = s - firstWordStep;

        weare.classList.toggle("is-on", s === weareStep);

        if (s >= firstWordStep) {
            flyStage();
        } else {
            unflyStage();
        }

        bigs.forEach(function (big, i) {
            big.classList.toggle("is-active", groupOf[i] === wordIndex);
            big.classList.toggle("is-past", groupOf[i] < wordIndex);
        });

        // each word gets one of the three photos as its background
        bgs.forEach(function (bg, i) {
            bg.classList.toggle("is-on", i === wordIndex && wordIndex >= 0);
        });
    }

    // the home hero starts on the same photo the cover ended with (instantly, no fade)
    function showHeroPhoto(index) {
        const heroSlides = document.querySelectorAll(".mai-hero-slide");
        if (!heroSlides.length) return;

        heroSlides.forEach(function (slide) {
            slide.style.transition = "none";
        });

        window.dispatchEvent(new CustomEvent("maiteam:hero-slide", { detail: index }));
        void document.body.offsetWidth;

        heroSlides.forEach(function (slide) {
            slide.style.transition = "";
        });
    }

    // ---------- the three words land in the home heading ----------
    function finalize() {
        animating = true;
        lifted = true;
        window.scrollTo(0, 0);     // the page stays locked at the top until the words have landed

        showHeroPhoto(bgs.length - 1);

        const heroH1 = document.querySelector(".mai-hero h1");
        const targets = Array.prototype.slice.call(document.querySelectorAll(".mai-hero h1 .mai-hl"));

        if (!heroH1 || targets.length !== bigs.length || reduceMotion) {
            finishFlight();
            return;
        }

        document.body.classList.add("mt-flying");

        // measure where the hero words really are (without their "appear" offset)
        heroH1.style.transform = "none";

        bigs.forEach(function (big) {
            big.style.transition = "none";
            big.style.opacity = big.classList.contains("is-active") ? "1" : "0";
            big.classList.add("is-settle");
        });
        void cover.offsetWidth;

        const moves = bigs.map(function (big, i) {
            const text = big.querySelector(".mt-big-text");
            const from = text.getBoundingClientRect();
            const to = targets[i].getBoundingClientRect();

            return {
                text: text,
                tx: (to.left + to.width / 2) - (from.left + from.width / 2),
                ty: (to.top + to.height / 2) - (from.top + from.height / 2),
                scale: to.width / from.width
            };
        });

        heroH1.style.transform = "";

        bigs.forEach(function (big) {
            big.style.transition = "";
            big.style.opacity = "1";
        });

        // black/colour fades away while the words travel
        cover.style.backgroundColor = "";
        cover.classList.add("is-flying");

        requestAnimationFrame(function () {
            moves.forEach(function (m) {
                m.text.style.transform =
                    "translate(" + m.tx + "px," + m.ty + "px) scale(" + m.scale + ")";
            });
        });

        setTimeout(finishFlight, 1100);
    }

    function finishFlight() {
        const heroH1 = document.querySelector(".mai-hero h1");

        if (heroH1) {
            heroH1.classList.add("is-in", "is-settled");
        }

        placeHeaderHat();
        showHeaderHat(true);
        document.body.classList.remove("mt-flying");
        cover.classList.add("is-flying");
        cover.style.pointerEvents = "none";
        cover.classList.add("is-gone");

        window.scrollTo(0, 0);
        holdScroll = true;         // ignore the rest of the scroll that opened the page
        holdUntil = Date.now() + 800;
        unlockPage();
        animating = false;
    }

    // bring the cover back (scroll up 3 times at the top of the page)
    function lowerCover() {
        upGestures = 0;
        animating = true;
        lifted = false;
        showHeaderHat(false);

        cover.style.pointerEvents = "auto";
        lockPage();
        window.scrollTo(0, 0);

        // reset instantly, then fade the cover back in
        cover.style.transition = "none";
        cover.classList.remove("is-flying");

        bigs.forEach(function (big) {
            big.style.transition = "none";
            big.style.opacity = "";
            big.classList.remove("is-settle");
            big.querySelector(".mt-big-text").style.transform = "";
        });

        step = lastWordStep;
        applyState(step);
        void cover.offsetWidth;

        cover.style.transition = "";
        bigs.forEach(function (big) {
            big.style.transition = "";
        });
        cover.classList.remove("is-gone");

        lock(600);
    }

    // ---------- stepping ----------
    function go(direction) {
        if (!ready || animating || lifted) return;

        if (direction > 0) {
            if (step < total) {
                bounceForward();
            } else if (step < lastWordStep) {
                step++;
                applyState(step);
                lock(step === firstWordStep ? 1000 : 700);
            } else {
                finalize();
            }
            return;
        }

        if (step === 0) return;

        if (step <= total) {
            bounceBack();
        } else {
            step--;
            applyState(step);
            lock(step === total ? 600 : 800);
        }
    }

    function registerUpGesture() {
        const now = Date.now();

        if (now - lastUpTime > gestureDelay) {
            upGestures++;
            lastUpTime = now;
        }

        if (upGestures >= 3) {
            lowerCover();
        }
    }

    // ---------- start ----------
    lockPage();

    window.addEventListener("load", function () {
        placeHeaderHat();

        setTimeout(function () {
            loader.classList.add("done");

            setTimeout(function () {
                sizeHat();
                place(parkedPos());
                ready = true;
            }, 650);
        }, 1500);
    });

    window.addEventListener("resize", function () {
        placeHeaderHat();

        if (!ready || animating || lifted) return;

        sizeHat();

        // re-measure whatever is currently on screen
        if (flown) {
            stage.style.transition = "none";
            unflyStage();
            void stage.offsetWidth;
            flyStage();
            void stage.offsetWidth;
            stage.style.transition = "";
        }

        if (step === 0) {
            place(parkedPos());
        } else {
            place(targetFor(Math.min(step, total) - 1));
            if (step >= total) {
                hat.style.transform += " rotate(-6deg)";
            }
        }
    });

    // ---------- wheel ----------
    window.addEventListener("wheel", function (e) {
        if (!ready) return;

        const now = Date.now();

        // a new gesture starts after a short pause between wheel events
        const gap = now - lastWheelTime;

        if (gap > 90) {
            wheelConsumed = false;
        }

        // momentum from the last scroll is over once the wheel has been quiet for a moment
        if (gap > 160 && now > holdUntil) {
            holdScroll = false;
        }

        lastWheelTime = now;

        if (!lifted) {
            e.preventDefault();

            if (Math.abs(e.deltaY) < 4 || wheelConsumed || animating) return;

            wheelConsumed = true;
            go(e.deltaY > 0 ? 1 : -1);
            return;
        }

        // words still flying, or the tail of the scroll that opened the page
        if (animating || holdScroll || now < holdUntil) {
            e.preventDefault();
            return;
        }

        if (e.deltaY < 0 && window.scrollY <= 0) {
            e.preventDefault();
            registerUpGesture();
        }
    }, { passive: false });

    // ---------- touch ----------
    window.addEventListener("touchstart", function (e) {
        if (!e.touches.length) return;
        touchStartY = e.touches[0].clientY;

        // holdScroll is only released by the mouse wheel, and phones never fire "wheel".
        // Without this, every swipe stays blocked once the intro has finished.
        if (Date.now() >= holdUntil) {
            holdScroll = false;
        }
    }, { passive: true });

    window.addEventListener("touchmove", function (e) {
        // a member page or the contact drawer is open: let it scroll normally
        if (document.body.classList.contains("mai-member-open") ||
            document.body.classList.contains("mai-contact-open")) {
            return;
        }

        if (ready && (!lifted || animating || holdScroll || Date.now() < holdUntil)) {
            e.preventDefault();
        }
    }, { passive: false });

    window.addEventListener("touchend", function (e) {
        if (!ready) return;

        const changed = e.changedTouches[0];
        if (!changed) return;

        const distance = touchStartY - changed.clientY; // positive = swipe up

        if (!lifted) {
            if (Math.abs(distance) > 30) {
                go(distance > 0 ? 1 : -1);
            }
            return;
        }

        if (distance < -35 && window.scrollY <= 0 && !animating) {
            registerUpGesture();
        }
    }, { passive: true });

    // ---------- keyboard ----------
    window.addEventListener("keydown", function (e) {
        if (!ready) return;

        if (lifted && animating && ["ArrowDown", "PageDown", " ", "ArrowUp", "PageUp", "End", "Home"].includes(e.key)) {
            e.preventDefault();
            return;
        }

        if (["ArrowDown", "PageDown", " "].includes(e.key) && !lifted) {
            e.preventDefault();
            go(1);
        }

        if (["ArrowUp", "PageUp"].includes(e.key)) {
            if (!lifted) {
                e.preventDefault();
                go(-1);
            } else if (window.scrollY <= 0 && !animating) {
                e.preventDefault();
                registerUpGesture();
            }
        }
    });
})();


/*
 * Meet the team: the four cards start as a fanned deck.
 * One click deals them out, smoothly, into the line.
 */
(function () {
    const grid = document.querySelector(".mai-team-grid");
    if (!grid) return;

    const wraps = Array.prototype.slice.call(grid.querySelectorAll(".mai-card-wrap"));
    const about = document.getElementById("mai-about");
    if (wraps.length < 2) return;

    const rotations = [-16, -6, 5, 15];
    const arcs = [12, 0, 0, 12];

    let stacked = true;
    let busy = false;
    let naturalHeight = 0;
    let dealTimer = null;

    function layoutDeck() {
        if (!stacked) return;

        const phone = window.innerWidth <= 520;
        const spread = phone ? 14 : 44;
        const tilt = phone ? 0.6 : 1;     // flatter fan on phones
        const size = phone ? 0.5 : 0.6;   // the closed deck is small, the cards grow as they are dealt

        // natural (dealt) height of the grid, then a smaller fixed height for the closed deck
        grid.style.height = "auto";
        naturalHeight = grid.offsetHeight;
        const cardHeight = wraps[0].offsetHeight || 540;
        const deckHeight = Math.round(cardHeight * size + 70);
        grid.style.height = deckHeight + "px";

        wraps.forEach(function (wrap, i) {
            const cx = wrap.offsetLeft + wrap.offsetWidth / 2;
            const cy = wrap.offsetTop + wrap.offsetHeight / 2;
            const offset = (i - (wraps.length - 1) / 2) * spread;
            // cards shrink toward their bottom edge, so lift them by the part that "sinks"
            const sink = wrap.offsetHeight * (1 - size) / 2;

            wrap.style.setProperty("--dx", (grid.clientWidth / 2 - cx + offset) + "px");
            wrap.style.setProperty("--dy", (deckHeight / 2 - cy + (arcs[i] || 0) - 20 - sink) + "px");
            wrap.style.setProperty("--rot", ((rotations[i] || 0) * tilt) + "deg");
            wrap.style.setProperty("--sc", size);
        });
    }

    function deal() {
        if (!stacked || busy) return;

        busy = true;
        stacked = false;

        // one by one: each card leaves the deck a moment after the one before
        wraps.forEach(function (wrap, i) {
            wrap.style.transitionDelay = (i * 0.38) + "s";
        });

        grid.style.height = naturalHeight + "px";
        grid.classList.remove("is-stacked");

        // settled = no drop-in bounce, cards just slide into their line and start to swing
        wraps.forEach(function (wrap) {
            wrap.classList.add("is-settled");
        });

        clearTimeout(dealTimer);
        dealTimer = setTimeout(function () {
            grid.style.height = "";
            wraps.forEach(function (wrap) {
                wrap.style.transitionDelay = "";
            });
            busy = false;
        }, 2700);
    }

    function restack() {
        if (stacked) return;

        stacked = true;
        busy = false;
        clearTimeout(dealTimer);

        grid.classList.add("mai-no-trans", "is-stacked");

        wraps.forEach(function (wrap) {
            wrap.style.transitionDelay = "";
            wrap.classList.remove("is-settled");

            const card = wrap.querySelector(".mai-id-card");
            if (card) card.classList.remove("is-flipped");
        });

        layoutDeck();
        void grid.offsetWidth;
        grid.classList.remove("mai-no-trans");
    }

    // clicks and keys on the closed deck deal the cards instead of flipping one
    grid.addEventListener("click", function (e) {
        if (stacked) {
            e.stopPropagation();
            e.preventDefault();
            deal();
        } else if (busy) {
            e.stopPropagation();
        }
    }, true);

    grid.addEventListener("keydown", function (e) {
        if (!stacked && !busy) return;

        if (e.key === "Enter" || e.key === " ") {
            e.stopPropagation();
            e.preventDefault();
            if (stacked) deal();
        }
    }, true);

    // when the section is fully scrolled away, close the deck again for the next visit
    window.addEventListener("scroll", function () {
        if (stacked || busy || !about) return;

        const r = about.getBoundingClientRect();
        const vh = window.innerHeight || document.documentElement.clientHeight;

        if (r.top > vh - 40 || r.bottom < 80) {
            restack();
        }
    }, { passive: true });

    window.addEventListener("resize", layoutDeck);
    window.addEventListener("load", function () {
        layoutDeck();
        setTimeout(layoutDeck, 800);
    });

    grid.classList.add("is-stacked");
    layoutDeck();
})();


/*
 * Member page overlay: it always starts exactly where the header ends,
 * so the home page can never peek through a gap at the top.
 */
(function () {
    const overlay = document.getElementById("mai-member-overlay");
    const header = document.querySelector(".mai-header");
    if (!overlay || !header) return;

    let frame = 0;

    function sync() {
        if (!document.body.classList.contains("mai-member-open")) {
            overlay.style.top = "";
            return;
        }

        overlay.style.top = (Math.floor(header.getBoundingClientRect().bottom) - 1) + "px";
    }

    // follow the header for a moment: its padding animates when the page opens
    function follow(ms) {
        cancelAnimationFrame(frame);
        const end = performance.now() + ms;

        (function tick() {
            sync();
            if (performance.now() < end) {
                frame = requestAnimationFrame(tick);
            }
        })();
    }

    new MutationObserver(function () {
        follow(700);
    }).observe(document.body, { attributes: true, attributeFilter: ["class"] });

    window.addEventListener("resize", function () {
        follow(150);
    });
})();
