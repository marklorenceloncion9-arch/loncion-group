<?php
$members = function_exists('maiteam_get_members') ? maiteam_get_members() : array();

// the four aces of the starting deck: diamonds, hearts, spades, clubs
$deck_suits = array("\u{2666}\u{FE0E}", "\u{2665}\u{FE0E}", "\u{2660}\u{FE0E}", "\u{2663}\u{FE0E}");
$deck_index = 0;
?>

<section class="mai-about" id="mai-about">

    <div class="mai-about-heading">
        <p class="mai-eyebrow">GET TO KNOW US</p>
        <h2>MEET THE TEAM</h2>
        <p class="mai-subtitle">Four individuals. Different stories. One team.</p>
    </div>

    <div class="mai-team-grid">

        <?php foreach ($members as $slug => $member) :
            $has_hover = !empty($member['hover']) && strpos($member['hover'], 'hover-head.svg') === false;
            $deck_suit = $deck_suits[$deck_index % 4];
            $deck_index++;
            ?>
            <div class="mai-card-wrap">
                <div class="mai-hanger">
                    <div class="mai-id-card" role="button" tabindex="0" data-member="<?php echo esc_attr($slug); ?>" aria-label="<?php echo esc_attr($member['name']); ?> - click to flip">
                        <div class="mai-card-inner">

                            <!-- what you see first: the back of a playing card -->
                            <div class="mai-card-front">
                                <span class="mai-deck-corner">A<b><?php echo esc_html($deck_suit); ?></b></span>
                                <span class="mai-deck-center"><?php echo esc_html($deck_suit); ?></span>
                                <span class="mai-deck-corner is-bottom">A<b><?php echo esc_html($deck_suit); ?></b></span>
                                <span class="mai-flip-hint">CLICK TO FLIP ↻</span>
                            </div>

                            <!-- after the flip: the whole info + show more -->
                            <div class="mai-card-back">
                                <div class="mai-card-photo">
                                    <img class="mai-card-photo-front" src="<?php echo esc_url($member['portrait']); ?>" alt="<?php echo esc_attr($member['name']); ?>">
                                    <?php if ($has_hover) : ?>
                                        <div class="mai-portrait-head">
                                            <img class="mai-portrait-mask" src="<?php echo esc_url($member['hover']); ?>" alt="">
                                        </div>
                                    <?php endif; ?>
                                </div>
                                <h3><?php echo esc_html($member['name']); ?></h3>
                                <p class="mai-card-role"><?php echo esc_html($member['role']); ?></p>
                                <ul class="mai-details">
                                    <li><span>Age</span><strong><?php echo esc_html($member['age']); ?></strong></li>
                                    <li><span>Birthdate</span><strong><?php echo esc_html($member['birthdate']); ?></strong></li>
                                    <li><span>Address</span><strong><?php echo esc_html($member['address']); ?></strong></li>
                                </ul>
                                <a class="mai-more-info" href="<?php echo esc_url(home_url('/' . $slug . '/')); ?>" data-member="<?php echo esc_attr($slug); ?>">SHOW MORE ↗</a>
                                <span class="mai-flip-hint">CLICK TO FLIP ↻</span>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        <?php endforeach; ?>

        <div class="mai-deck-hint" aria-hidden="true">CLICK TO DEAL</div>

    </div>

</section>
