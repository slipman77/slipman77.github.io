(function() {

	var links = Array.prototype.slice.call(document.querySelectorAll('.gallery a')),
		viewer = document.getElementById('viewer'),
		image = viewer.querySelector('img'),
		caption = viewer.querySelector('.viewer-caption'),
		credit = viewer.querySelector('.viewer-credit'),
		current = 0,
		touchX = null;

	// Older browsers without <dialog> simply follow the link to the large photo.
	if (!viewer.showModal)
		return;

	function wrap(index) {
		return (index + links.length) % links.length;
	}

	function show(index) {
		current = wrap(index);

		var link = links[current];

		image.src = link.href;
		image.alt = link.querySelector('img').alt;
		caption.textContent = link.getAttribute('data-pose');
		credit.textContent = link.parentNode.nextElementSibling.textContent;

		// Load the neighboring photos ahead of time.
		new Image().src = links[wrap(current + 1)].href;
		new Image().src = links[wrap(current - 1)].href;
	}

	links.forEach(function(link, index) {
		link.addEventListener('click', function(event) {
			if (event.ctrlKey || event.metaKey || event.shiftKey)
				return;

			event.preventDefault();
			show(index);
			viewer.showModal();
		});
	});

	viewer.addEventListener('click', function(event) {
		if (event.target.closest('.viewer-previous'))
			show(current - 1);
		else if (event.target.closest('.viewer-next'))
			show(current + 1);
		else if (event.target.closest('.viewer-close') || event.target === viewer || event.target.matches('.viewer-photo'))
			viewer.close();
	});

	viewer.addEventListener('keydown', function(event) {
		if (event.key === 'ArrowLeft')
			show(current - 1);
		else if (event.key === 'ArrowRight')
			show(current + 1);
	});

	// Swipe with one finger; two fingers are left alone for pinch-to-zoom.
	viewer.addEventListener('touchstart', function(event) {
		touchX = event.touches.length === 1 ? event.touches[0].clientX : null;
	}, { passive: true });

	viewer.addEventListener('touchend', function(event) {
		if (touchX === null || (window.visualViewport && window.visualViewport.scale > 1))
			return;

		var distance = event.changedTouches[0].clientX - touchX;
		touchX = null;

		if (Math.abs(distance) > 50)
			show(current + (distance < 0 ? 1 : -1));
	});

})();
