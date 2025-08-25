  document.getElementById('add-to-cart-btn').addEventListener('click', function () {
    const name = this.getAttribute('data-name');
    const price = this.getAttribute('data-price');
    // Get selected size
    const selectedSizeElem = document.querySelector('.sizes .w.jquery');
    const size = selectedSizeElem ? selectedSizeElem.getAttribute('data-size') : '';
    if (!size) {
      if (typeof Swal !== 'undefined') {
        Swal.fire({
          icon: 'warning',
          title: 'Select Size',
          text: 'Please select a size before adding to cart.',
          confirmButtonColor: '#000'
        });
      } else {
        alert('Please select a size before adding to cart.');
      }
      return;
    }
    // Get main image src (first carousel image)
    const imgElem = document.querySelector('.carousel-item.active img');
    const img = imgElem ? imgElem.getAttribute('src') : '';
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    // Check if product with same name and size already exists
    let found = false;
    for (let item of cart) {
      if (item.name === name && item.size === size) {
        found = true;
        break;
      }
    }
    if (found) {
      if (typeof Swal !== 'undefined') {
        Swal.fire({
          icon: 'info',
          title: 'Already in Cart',
          text: name + ' (' + size + ') is already in your cart!',
          confirmButtonColor: '#000',
          showCancelButton: true,
          confirmButtonText: 'Go to Cart',
          cancelButtonText: 'Continue Shopping'
        }).then((result) => {
          if (result.isConfirmed) {
            window.location.href = 'cart.html';
          }
        });
      } else {
        alert(name + ' (' + size + ') is already in your cart!');
      }
      return;
    }
    cart.push({ name, price, size, img, qty: 1 });
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    if (typeof Swal !== 'undefined') {
      Swal.fire({
        icon: 'success',
        title: 'Added to Cart',
        text: name + ' (' + size + ') has been added to your cart!',
        confirmButtonColor: '#000',
        showCancelButton: true,
        confirmButtonText: 'Go to Cart',
        cancelButtonText: 'Continue Shopping'
      }).then((result) => {
        if (result.isConfirmed) {
          window.location.href = 'cart.html';
        }
      });
    }
  });