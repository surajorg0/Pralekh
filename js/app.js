(function () {
  window.onload = function () {
    var preloader = document.querySelector('.page-loading');
    if (preloader) {
      preloader.classList.remove('active');
      setTimeout(function () {
        preloader.remove();
      }, 2000);
    }

    setTimeout(() => {

      // Show Bootstrap 5 Modal
      var popNotification = document.querySelector('#popNotification');
      if (popNotification) {
        var modal = new bootstrap.Modal(popNotification);
        modal.show();
      }
    }, 3000);
  };
})();
