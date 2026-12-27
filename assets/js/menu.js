(function() {

	var button = document.querySelector('.menu-button'),
		nav = document.getElementById('nav');

	function setOpen(open) {
		nav.classList.toggle('open', open);
		button.setAttribute('aria-expanded', open);
		button.textContent = open ? 'Close' : 'Menu';
	}

	button.addEventListener('click', function() {
		setOpen(!nav.classList.contains('open'));
	});

	nav.addEventListener('click', function(event) {
		if (event.target.closest('a'))
			setOpen(false);
	});

	document.addEventListener('keydown', function(event) {
		if (event.key === 'Escape' && nav.classList.contains('open')) {
			setOpen(false);
			button.focus();
		}
	});

})();
