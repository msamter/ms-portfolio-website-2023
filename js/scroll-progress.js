(function ($) {
  'use strict';

  if (typeof $ !== 'function') return;

  $(function () {
    var $bar = $('#scroll-progress-bar');
    if (!$bar.length) return;

    var ticking = false;

    function updateProgress() {
      var scrollTop = Math.max(0, $(window).scrollTop());
      var docHeight = Math.max(
        $(document).height(),
        document.documentElement.scrollHeight,
        document.body.scrollHeight
      );
      var winHeight = $(window).height();
      var scrollable = docHeight - winHeight;
      var percent = scrollable > 0 ? Math.min(100, Math.max(0, (scrollTop / scrollable) * 100)) : 0;

      $bar.css('width', percent.toFixed(2) + '%').attr('aria-valuenow', Math.round(percent));
      ticking = false;
    }

    function requestUpdate() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateProgress);
      }
    }

    $(window).on('scroll resize load', requestUpdate);

    if (typeof window.ResizeObserver === 'function') {
      var observer = new window.ResizeObserver(requestUpdate);
      observer.observe(document.body);
    }

    updateProgress();
  });
})(window.jQuery);
