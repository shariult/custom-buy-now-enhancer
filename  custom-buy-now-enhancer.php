<?php
/**
 * Plugin Name: Buy Now Enhancer
 * Description: Disables Buy Now button after click, resets cart on browser close.
 * Version: 1.2
 * Author: Md. Shariul Islam
 */

// Enqueue JS
add_action('wp_enqueue_scripts', function() {
    wp_enqueue_script('custom-buy-now-enhancer', plugin_dir_url(__FILE__) . 'main.js', [], null, true);

    wp_localize_script('custom-buy-now-enhancer', 'buy_now_ajax_data', [
        'ajax_url' => admin_url('admin-ajax.php'),
    ]);
});

// AJAX hook to clear cart
add_action('wp_ajax_clear_cart_on_unload', 'clear_cart_on_unload');
add_action('wp_ajax_nopriv_clear_cart_on_unload', 'clear_cart_on_unload');

function clear_cart_on_unload() {
    if (class_exists('WC_Cart')) {
        WC()->cart->empty_cart();
    }
    wp_die();
}
