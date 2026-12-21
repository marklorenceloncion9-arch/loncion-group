<?php
/**
 * Projects — scroll-driven 3D card stack.
 *
 * Edit the $projects list below. Each project becomes a card in the stack.
 * 'image' is optional (cards without one show a text tile).
 * 'kind'  => 'web' (landscape screenshot), 'mobile' (portrait screenshot) or 'soon' (no screenshot).
 *
 * Add or remove projects freely: the section height and animation adapt to the count.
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
        // IoT project. To change the photo, replace assets/img/projects/fireguard-iot.jpg
        'kind'  => 'mobile',   // 'mobile' = portrait photo/screenshot
        'label' => 'IoT',
        'title' => 'FireGuard',
        'text'  => 'Our IoT project: a fire alert prototype.',
        'description' => 'FireGuard is the IoT project we built as a team. The prototype has a microcontroller and its parts wired on a breadboard, tested on a model with separate rooms.',
        'image' => maiteam_theme_img('projects/fireguard.jpg'),
        'alt'   => 'FireGuard IoT prototype: a breadboard with wires on a red board above a cardboard model with rooms',
    ),
);

$total = count($projects);
?>
<script>document.documentElement.classList.add('mai-stack-js');</script>

<section class="mai-stack mai-night" id="mai-projects" style="--ms-count:<?php echo (int) $total; ?>;--np-img:url(<?php echo esc_url(maiteam_theme_img('night-path.jpg')); ?>)" data-snap="on" aria-label="Projects">

    <div class="mai-stack-pin">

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


        <div class="mai-projects-heading mai-stack-heading">
            <p class="mai-eyebrow">SELECTED WORK</p>
            <h2>PROJECTS</h2>
            <p class="mai-subtitle">The same care, built for the browser and the phone.</p>
            <button type="button" class="mai-night-switch" id="mai-night-switch">💡 Turn on the lights</button>
        </div>

        <div class="mai-stack-stage">
            <ol class="mai-stack-deck">
                <?php foreach ($projects as $index => $project) :
                    $has_image = !empty($project['image']);
                    $number    = sprintf('%02d', $index + 1);
                ?>
                    <li class="mai-stack-card is-<?php echo esc_attr($project['kind']); ?>" data-index="<?php echo (int) $index; ?>">
                        <article class="mai-stack-face" tabindex="0" role="button"
                            data-title="<?php echo esc_attr($project['title']); ?>"
                            data-text="<?php echo esc_attr($project['description']); ?>"
                            data-image="<?php echo esc_url($project['image'] ?? ''); ?>">

                            <div class="mai-stack-media"<?php echo $has_image ? ' style="--ms-shot:url(' . esc_url($project['image']) . ')"' : ''; ?>>
                                <?php if ($has_image) : ?>
                                    <span class="mai-stack-shot">
                                        <img
                                            src="<?php echo esc_url($project['image']); ?>"
                                            alt="<?php echo esc_attr($project['alt']); ?>"
                                            decoding="async"
                                            <?php echo $index > 1 ? 'loading="lazy"' : ''; ?>
                                        >
                                    </span>
                                <?php else : ?>
                                    <span class="mai-stack-soon" aria-hidden="true"><?php echo esc_html($number); ?></span>
                                <?php endif; ?>
                            </div>

                            <div class="mai-stack-body">
                                <p class="mai-stack-label"><span><?php echo esc_html($number); ?></span><?php echo esc_html($project['label']); ?></p>
                                <h3><?php echo esc_html($project['title']); ?></h3>
                                <p class="mai-stack-lead"><?php echo esc_html($project['text']); ?></p>
                                <p class="mai-stack-desc"><?php echo esc_html($project['description']); ?></p>
                            </div>

                        </article>
                        <span class="mai-stack-shade" aria-hidden="true"></span>
                        <span class="mai-stack-ring" aria-hidden="true"></span>
                    </li>
                <?php endforeach; ?>
            </ol>
        </div>

        <div class="mai-stack-hud">
            <p class="mai-stack-count" aria-live="polite"><strong>01</strong><span>/ <?php echo esc_html(sprintf('%02d', $total)); ?></span></p>

            <div class="mai-stack-dots">
                <?php foreach ($projects as $index => $project) : ?>
                    <button type="button" class="mai-stack-dot" data-go="<?php echo (int) $index; ?>" aria-label="<?php echo esc_attr('Show project ' . ($index + 1) . ': ' . $project['title']); ?>"></button>
                <?php endforeach; ?>
            </div>

            <p class="mai-stack-hint" aria-hidden="true">Scroll<i></i></p>
        </div>

    </div>

</section>

<dialog class="mai-project-dialog" id="mai-project-dialog" aria-labelledby="mai-project-title">
    <button type="button" data-close>Close</button>
    <img src="" alt="">
    <h3 id="mai-project-title"></h3>
    <p></p>
</dialog>

<style>
.mai-stack-face{cursor:pointer}
.mai-project-dialog button{display:inline-block;margin-top:14px;padding:10px 22px;border:1px solid rgba(255,255,255,.35);border-radius:999px;background:#1b1d25;color:#fff;font:700 14px Arial,Helvetica,sans-serif;cursor:pointer;text-decoration:none}
.mai-project-dialog{width:min(720px,92vw);max-height:88vh;overflow:auto;padding:24px;border:1px solid rgba(255,255,255,.15);border-radius:16px;background:#12141a;color:#fff;font-family:Arial,Helvetica,sans-serif;text-align:center}
.mai-project-dialog::backdrop{background:rgba(0,0,0,.8)}
.mai-project-dialog img{display:block;max-width:100%;max-height:55vh;margin:16px auto}
.mai-project-dialog p{line-height:1.7;color:#ececec}
.mai-project-dialog [hidden]{display:none}
</style>

<script>
(function () {
    var box = document.getElementById('mai-project-dialog');
    document.querySelectorAll('.mai-stack-face').forEach(function (card) {
        function open() {
            var img = box.querySelector('img');
            img.src = card.dataset.image;
            img.alt = card.dataset.title;
            img.hidden = !card.dataset.image;
            box.querySelector('h3').textContent = card.dataset.title;
            box.querySelector('p').textContent = card.dataset.text;
            box.showModal();
        }
        card.addEventListener('click', open);
        card.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                open();
            }
        });
    });
    box.addEventListener('click', function (e) {
        if (e.target === box || e.target.hasAttribute('data-close')) box.close();
    });
})();
</script>
