<?php
$uploads   = wp_upload_dir();
$mt_images = array(
    $uploads['baseurl'] . '/2026/11/Confident-Team-in-Black-Suits.png',
    $uploads['baseurl'] . '/2026/11/Formal-Young-Business-Team-Portrait.png',
    $uploads['baseurl'] . '/2026/11/Professional-Team-Portrait-on-Black.png',
);
?>
<div id="maiteam-cover">

    <div id="maiteam-loader">
        <div class="mt-loader-logo">MAITEAM</div>
        <div class="mt-loader-line"></div>
        <div class="mt-loader-label">LOADING EXPERIENCE</div>
    </div>

    <div class="mt-bgs" aria-hidden="true">
        <?php foreach ($mt_images as $mt_image) : ?>
            <div
                class="mt-bg"
                style="background-image: url('<?php echo esc_url($mt_image); ?>');"
            ></div>
        <?php endforeach; ?>
    </div>

    <div class="mt-words" aria-hidden="true">
        <div class="mt-big"><span class="mt-big-text">CREATIVITY</span></div>
        <div class="mt-big"><span class="mt-big-text">INNOVATION</span></div>
        <div class="mt-big is-and"><span class="mt-big-text">AND</span></div>
        <div class="mt-big is-ex"><span class="mt-big-text">EXCELLENCE</span></div>
    </div>

    <div class="mt-stage" id="mt-stage">

        <div class="mt-weare" id="mt-weare" aria-hidden="true">WE ARE</div>

        <div class="mt-word" aria-label="MAITEAM">
            <span>M</span><span>A</span><span>I</span><span>T</span><span>E</span><span>A</span><span>M</span>
        </div>

        <div class="mt-hat" id="mt-hat" aria-hidden="true">
            <svg viewBox="0 0 220 120" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="110" cy="92" rx="104" ry="20" fill="#111" stroke="#fff" stroke-width="3"/>
                <path d="M44 88 C40 40 62 10 96 12 C104 22 116 22 124 12 C158 10 180 40 176 88 C150 100 70 100 44 88Z" fill="#111" stroke="#fff" stroke-width="3"/>
                <path d="M96 12 C100 30 120 30 124 12" fill="none" stroke="#fff" stroke-width="3"/>
                <path d="M45 76 C70 88 150 88 175 76 L176 88 C150 100 70 100 44 88Z" fill="#fff"/>
                <rect x="140" y="78" width="14" height="14" rx="2" fill="#111" transform="rotate(8 147 85)"/>
            </svg>
        </div>

    </div>

</div>
