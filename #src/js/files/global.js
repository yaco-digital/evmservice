window.addEventListener('DOMContentLoaded', function () {
	// tabs
	jQuery('.tabgroup > div').removeClass('show');
	jQuery('.tabgroup > div:first-of-type').addClass('show');
	jQuery('.custom-tabs a').click(function (e) {
		e.preventDefault();
		let $this = $(this),
			tabgroup = '#' + $this.parents('.custom-tabs').data('tabgroup'),
			others = $this.closest('li').siblings().children('a'),
			target = $this.attr('href');
		others.removeClass('active');
		$this.addClass('active');
		jQuery(tabgroup).children('div').removeClass('show');
		jQuery(target).addClass('show');
	});

	// tariff slider
	$('.tariff-cards-slider').slick({
		dots: false,
		infinite: true,
		slidesToShow: 3,
		prevArrow: '<button type=" button" class="slick-prev pull-left"><svg xmlns="http://www.w3.org/2000/svg" width="33" height="33" viewBox="0 0 33 33" fill="none"><path d="M22.6624 31.03C22.8671 31.2347 23.1229 31.337 23.4043 31.337C23.6857 31.337 23.9415 31.2347 24.1461 31.03C24.5555 30.6207 24.5555 29.9556 24.1461 29.5463L11.0996 16.4998L24.1461 3.4533C24.5555 3.04399 24.5555 2.37888 24.1461 1.96957C23.7368 1.56027 23.0717 1.56027 22.6624 1.96957L8.87405 15.7579C8.46475 16.1672 8.46475 16.8324 8.87405 17.2417L22.6624 31.03Z" fill="#BECBE2"/></svg></button>',
		nextArrow: '<button type="button" class="slick-next pull-right"><svg xmlns="http://www.w3.org/2000/svg" width="33" height="33" viewBox="0 0 33 33" fill="none"><path d="M10.3376 31.03C10.1329 31.2347 9.87711 31.337 9.59571 31.337C9.31432 31.337 9.0585 31.2347 8.85385 31.03C8.44455 30.6207 8.44455 29.9556 8.85385 29.5463L21.9004 16.4998L8.85385 3.4533C8.44455 3.04399 8.44455 2.37888 8.85385 1.96957C9.26315 1.56027 9.92827 1.56027 10.3376 1.96957L24.1259 15.7579C24.5352 16.1672 24.5352 16.8324 24.1259 17.2417L10.3376 31.03Z" fill="#BECBE2"/></svg></button>',
		responsive: [
			{
				breakpoint: 1251,
				settings: {
					slidesToShow: 2,
					slidesToScroll: 2,

				}
			},
			{
				breakpoint: 700,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,

				}
			}
		]
	});

	// projects (review) slider
	$('.reviews-area-slider').slick({
		dots: false,
		infinite: true,
		slidesToShow: 2,
		prevArrow: '<button type=" button" class="slick-prev pull-left"><svg xmlns="http://www.w3.org/2000/svg" width="33" height="33" viewBox="0 0 33 33" fill="none"><path d="M22.6624 31.03C22.8671 31.2347 23.1229 31.337 23.4043 31.337C23.6857 31.337 23.9415 31.2347 24.1461 31.03C24.5555 30.6207 24.5555 29.9556 24.1461 29.5463L11.0996 16.4998L24.1461 3.4533C24.5555 3.04399 24.5555 2.37888 24.1461 1.96957C23.7368 1.56027 23.0717 1.56027 22.6624 1.96957L8.87405 15.7579C8.46475 16.1672 8.46475 16.8324 8.87405 17.2417L22.6624 31.03Z" fill="#BECBE2"/></svg></button>',
		nextArrow: '<button type="button" class="slick-next pull-right"><svg xmlns="http://www.w3.org/2000/svg" width="33" height="33" viewBox="0 0 33 33" fill="none"><path d="M10.3376 31.03C10.1329 31.2347 9.87711 31.337 9.59571 31.337C9.31432 31.337 9.0585 31.2347 8.85385 31.03C8.44455 30.6207 8.44455 29.9556 8.85385 29.5463L21.9004 16.4998L8.85385 3.4533C8.44455 3.04399 8.44455 2.37888 8.85385 1.96957C9.26315 1.56027 9.92827 1.56027 10.3376 1.96957L24.1259 15.7579C24.5352 16.1672 24.5352 16.8324 24.1259 17.2417L10.3376 31.03Z" fill="#BECBE2"/></svg></button>',
		responsive: [
			{
				breakpoint: 931,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,

				}
			}
		]
	});
	// accordeon
	(function ($) {
		// variables
		var accordionBtn = document.querySelectorAll('.accordion-title');
		var allTexts = document.querySelectorAll('.content');
		var accIcon = document.querySelectorAll('.accordion-icon');

		// event listener
		accordionBtn.forEach(function (el) {
			el.addEventListener('click', toggleAccordion)
		});

		// function
		function toggleAccordion(el) {
			var targetText = el.currentTarget.nextElementSibling.classList;
			var targetAccIcon = el.currentTarget.children[0];
			var target = el.currentTarget;

			if (targetText.contains('show')) {
				targetText.remove('show');
				targetAccIcon.classList.remove('rotate');
				target.classList.remove('active');
			}
			else {
				accordionBtn.forEach(function (el) {
					el.classList.remove('active');

					allTexts.forEach(function (el) {
						el.classList.remove('show');
					})

					accIcon.forEach(function (el) {
						el.classList.remove('rotate');
					})

				})
				targetText.add('show');
				target.classList.add('active');
				targetAccIcon.classList.add('rotate');
			}
		}
	})(jQuery);
});


document.addEventListener("DOMContentLoaded", () => {
	const items = document.querySelectorAll(".s-modules-cards__item");

	items.forEach(item => {
		const btn = item.querySelector(".s-modules-cards__btn .more-button");
		const dropdown = item.querySelector(".s-modules-cards__dropdown");

		btn.addEventListener("click", (e) => {
			e.stopPropagation();

			// Закрываем все остальные dropdown
			document.querySelectorAll(".s-modules-cards__dropdown").forEach(d => {
				if (d !== dropdown) d.classList.remove("show");
			});

			// Переключаем текущий
			dropdown.classList.toggle("show");
		});
	});

	// Клик вне — закрываем всё
	document.addEventListener("click", () => {
		document
			.querySelectorAll(".s-modules-cards__dropdown")
			.forEach(d => d.classList.remove("show"));
	});
});