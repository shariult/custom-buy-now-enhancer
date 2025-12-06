// Disable Buy Now buttons after click
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('a.pisol_buy_now_button').forEach(button => {
    button.addEventListener('click', function (e) {
      this.disabled = true;
      this.style.pointerEvents = 'none';
      this.style.opacity = '0.5';
      this.innerText = 'Redirecting...';
    });
  });

  document.querySelectorAll('button.pisol_buy_now_button').forEach(button => {
    button.addEventListener('click', function (e) {
      // Prevent double-click
      if (button.classList.contains('disabled')) {
        e.preventDefault();
        return;
      }

      // Prevent default form submit
      e.preventDefault();

      // Disable both buttons
      const form = button.closest('form');
      const addToCartBtn = form.querySelector('.single_add_to_cart_button');

      button.classList.add('disabled');
      button.innerText = 'Redirecting...';
      button.style.pointerEvents = 'none';
      button.disabled = true;

      if (addToCartBtn) {
        addToCartBtn.classList.add('disabled');
        addToCartBtn.style.pointerEvents = 'none';
        addToCartBtn.disabled = true;
      }

      // Add a hidden input to simulate "Buy Now" behavior
      const quickCheckoutInput = document.createElement('input');
      quickCheckoutInput.type = 'hidden';
      quickCheckoutInput.name = 'pi_quick_checkout';
      quickCheckoutInput.value = button.value;
      form.appendChild(quickCheckoutInput);

      // Submit the form
      form.submit();
    });
  });

});


// Clear WooCommerce cart on browser close
window.addEventListener('beforeunload', function (e) {
  navigator.sendBeacon(buy_now_ajax_data.ajax_url, new URLSearchParams({
    action: 'clear_cart_on_unload'
  }));
});
