
<!DOCTYPE html>
<html <?php language_attributes(); ?>>

<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <?php wp_head(); ?>
</head>

<body <?php body_class(); ?>>

<?php
wp_body_open();

$is_member = (bool) get_query_var('maiteam_member');
$home_href = $is_member ? home_url('/#home') : '#home';
$about_href = $is_member ? home_url('/#mai-about') : '#mai-about';
$projects_href = $is_member ? home_url('/#mai-projects') : '#mai-projects';
$languages_href = $is_member ? home_url('/#mai-languages') : '#mai-languages';
$contact_href = $is_member ? home_url('/#contact') : '#contact';
?>

<header class="mai-header">

    <div class="mai-header-container">

        <a href="<?php echo esc_url($home_href); ?>" class="mai-logo" aria-label="MAITEAM">
            <span class="mai-logo-word" id="mai-logo-word" aria-hidden="true"><span>M</span><span>A</span><span>I</span><span>T</span><span>E</span><span>A</span><span>M</span><i class="mai-logo-hat">
            <svg viewBox="0 0 220 120" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="110" cy="92" rx="104" ry="20" fill="#111" stroke="#fff" stroke-width="3"/>
                <path d="M44 88 C40 40 62 10 96 12 C104 22 116 22 124 12 C158 10 180 40 176 88 C150 100 70 100 44 88Z" fill="#111" stroke="#fff" stroke-width="3"/>
                <path d="M96 12 C100 30 120 30 124 12" fill="none" stroke="#fff" stroke-width="3"/>
                <path d="M45 76 C70 88 150 88 175 76 L176 88 C150 100 70 100 44 88Z" fill="#fff"/>
                <rect x="140" y="78" width="14" height="14" rx="2" fill="#111" transform="rotate(8 147 85)"/>
            </svg>
            </i></span>
        </a>

        <button type="button" class="mai-burger" aria-label="Menu" aria-expanded="false">
            <span></span><span></span><span></span>
        </button>

        <nav class="mai-navigation" aria-label="Primary">
            <a href="<?php echo esc_url($home_href); ?>"<?php echo $is_member ? '' : ' class="is-active"'; ?>>Home</a>
            <a href="<?php echo esc_url($about_href); ?>">About Us</a>
            <a href="<?php echo esc_url($projects_href); ?>">Projects</a>
            <a href="<?php echo esc_url($languages_href); ?>">Languages</a>
            <a href="<?php echo esc_url($contact_href); ?>">Contact</a>
        </nav>

    </div>

</header>

<script>
(function () {
    var header = document.querySelector('.mai-header');
    var burger = header.querySelector('.mai-burger');
    function set(open) {
        header.classList.toggle('is-menu-open', open);
        burger.setAttribute('aria-expanded', open);
    }
    burger.addEventListener('click', function () {
        set(!header.classList.contains('is-menu-open'));
    });
    header.querySelectorAll('.mai-navigation a').forEach(function (a) {
        a.addEventListener('click', function () { set(false); });
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') set(false);
    });
})();
</script>
