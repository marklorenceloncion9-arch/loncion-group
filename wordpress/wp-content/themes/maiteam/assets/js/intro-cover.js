
(function () {
    const cover = document.getElementById("maiteam-cover");
    const loader = document.getElementById("maiteam-loader");
    const mark = document.getElementById("mai-wordmark");
    const logo = document.getElementById("mai-logo");
    const leftWord = mark ? mark.querySelector(".mt-word-left") : null;
    const rightWord = mark ? mark.querySelector(".mt-word-right") : null;

    if (!cover || !loader) return;
    if (cover.dataset.initialized === "true") return;
    cover.dataset.initialized = "true";

    const lamp = document.getElementById("mt-lamp");
    const lampSwitch = document.getElementById("mt-lamp-switch");

    let progress = 0;
    let targetProgress = 0;
    let ready = false;
    let lit = false;
    let animationFrame = null;

    let touchStartY = 0;

    const smoothness = 0.075;
    const scrollSensitivity = 0.0012;
    let entrance = true;

    function clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    }

    function easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function easeOutQuart(t) {
        return 1 - Math.pow(1 - t, 4);
    }

    function bigSize() {
        if (window.innerWidth <= 600) {
            return Math.max(36, Math.min(58, window.innerWidth * 0.08));
        }

        return Math.max(44, Math.min(108, window.innerWidth * 0.072));
    }

    function undock() {
        if (!mark || !logo) return;

        if (mark.parentElement !== document.body) {
            document.body.appendChild(mark);
        }

        mark.classList.add("is-flying", "is-shown");
        mark.classList.remove("is-docked", "is-arriving");
        mark.classList.toggle("is-lit", lit);
        logo.classList.add("is-holding");
    }

    function dock() {
        if (!mark || !logo) return;

        mark.classList.remove("is-flying", "is-shown", "is-arriving", "is-lit");
        mark.classList.add("is-docked");
        logo.classList.remove("is-holding");
        mark.style.cssText = "";

        if (leftWord) leftWord.style.cssText = "";
        if (rightWord) rightWord.style.cssText = "";

        if (mark.parentElement !== logo) {
            logo.appendChild(mark);
        }
    }

    function placeMark(amount) {
        if (!mark || !logo || !leftWord || !rightWord) return;

        const travel = easeOutQuart(clamp((amount - 0.12) / 0.78, 0, 1));
        const small = parseFloat(window.getComputedStyle(logo).fontSize) || 26;
        const size = bigSize() + (small - bigSize()) * travel;
        const gap = 0.08 * (1 - travel);
        const settle = "1";

        mark.style.fontSize = size + "px";
        mark.style.flexDirection = "row";
        mark.style.alignItems = "center";
        mark.style.lineHeight = ".85";
        leftWord.style.paddingRight = gap + "em";
        rightWord.style.paddingLeft = gap + "em";
        leftWord.style.backgroundColor = "transparent";
        rightWord.style.backgroundColor = "transparent";

        const slot = logo.getBoundingClientRect();
        const lampBox = lamp ? lamp.getBoundingClientRect() : null;
        const lampHead = lampBox ? lampBox.left + lampBox.width * 0.46 : window.innerWidth * 0.72;
        const coverX = Math.max(24, lampHead - mark.offsetWidth - Math.max(260, window.innerWidth * 0.2));
        const coverY = (window.innerHeight - mark.offsetHeight) / 2;
        const x = coverX + (slot.left - coverX) * travel;
        const y = coverY + (slot.top - coverY) * travel;

        mark.style.transform = "translate3d(" + x + "px," + y + "px,0) scale(" + settle + ")";
    }

    function syncMark(amount) {
        if (!mark || !logo) return;

        if (amount >= 0.999) {
            dock();
            return;
        }

        undock();

        if (amount <= 0.001 && entrance) {
            placeMark(0);
            return;
        }

        entrance = false;
        mark.classList.remove("is-arriving");

        if (leftWord) leftWord.style.animation = "none";
        if (rightWord) rightWord.style.animation = "none";

        placeMark(amount);
    }

    function lockPage() {
        document.documentElement.style.overflow = "hidden";
        document.body.style.overflow = "hidden";
    }

    function unlockPage() {
        document.documentElement.style.overflow = "";
        document.body.style.overflow = "";
    }

    function animate() {
        const difference = targetProgress - progress;

        progress += difference * smoothness;

        if (Math.abs(difference) < 0.0005) {
            progress = targetProgress;
        }

        cover.style.transform = "translate3d(0," + (-progress * 100) + "%,0)";
        cover.style.pointerEvents = progress >= 0.999 ? "none" : "auto";
        syncMark(progress);

        if (progress >= 0.999) {
            unlockPage();
        } else {
            lockPage();
        }

        if (progress !== targetProgress) {
            animationFrame = requestAnimationFrame(animate);
        } else {
            animationFrame = null;
        }
    }

    function updateTarget(value) {
        targetProgress = Math.max(0, Math.min(1, value));

        if (animationFrame === null) {
            animationFrame = requestAnimationFrame(animate);
        }
    }

    function setLight(on) {
        lit = on;

        if (lamp) lamp.classList.toggle("is-lit", on);
        cover.classList.toggle("is-lit", on);

        if (lampSwitch) {
            lampSwitch.setAttribute("aria-checked", on ? "true" : "false");
            lampSwitch.setAttribute("aria-label", on ? "Turn the light off" : "Turn the light on");
        }

        if (mark) {
            mark.classList.add("is-shown");
            mark.classList.toggle("is-lit", on);
        }

        if (!on) {
            ready = false;
            entrance = true;
            return;
        }

        placeMark(0);
        ready = true;
    }

    if (lampSwitch) {
        lampSwitch.addEventListener("click", function () {
            setLight(!lit);
        });

        lampSwitch.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setLight(!lit);
            }
        });
    }

    if (mark && logo) {
        document.body.classList.add("has-cover");
        undock();
        placeMark(0);
    }

    lockPage();
    cover.classList.add("intro-start");

    window.addEventListener("wheel", function (e) {
        if (!ready || targetProgress >= 1) return;

        e.preventDefault();
        updateTarget(targetProgress + e.deltaY * scrollSensitivity);
    }, { passive: false });

    window.addEventListener("touchstart", function (e) {
        if (!e.touches.length) return;
        touchStartY = e.touches[0].clientY;
    }, { passive: true });

    window.addEventListener("touchmove", function (e) {
        if (!ready || targetProgress >= 1 || !e.touches.length) return;

        const currentY = e.touches[0].clientY;
        const movement = touchStartY - currentY;

        touchStartY = currentY;

        if (movement === 0) return;

        e.preventDefault();
        updateTarget(targetProgress + movement * 0.003);
    }, { passive: false });

    window.addEventListener("keydown", function (e) {
        if (!ready || targetProgress >= 1) return;

        if (["ArrowDown", "PageDown", " "].includes(e.key)) {
            e.preventDefault();
            updateTarget(targetProgress + 0.15);
        }

        if (["ArrowUp", "PageUp"].includes(e.key) && targetProgress > 0) {
            e.preventDefault();
            updateTarget(targetProgress - 0.15);
        }
    });

    window.addEventListener("resize", function () {
        if (!mark || !mark.classList.contains("is-flying")) return;
        placeMark(progress);
    });
})();
