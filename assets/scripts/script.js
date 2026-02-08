$(document).ready(function() {

	console.log($) // JQUERY IS WORKING!
	console.log("Ready to code!");

	// iOS Safari viewport fix: set a CSS var based on the visual viewport
	function setVisualViewportHeight() {
		var height = (window.visualViewport && window.visualViewport.height) || window.innerHeight;
		document.documentElement.style.setProperty('--vvh', (height * 0.01) + 'px');
	}

	setVisualViewportHeight();
	window.addEventListener('resize', setVisualViewportHeight);
	if (window.visualViewport) {
		window.visualViewport.addEventListener('resize', setVisualViewportHeight);
		window.visualViewport.addEventListener('scroll', setVisualViewportHeight);
	}

	// Toggle switch for the nav bar icon toggle
	$('.icon-toggle-container').on('click', function() {
		$(this).toggleClass('is-on');
	});

	// GREY HOME PAGE

	var loc = window.location.href; // returns the full URL
	if(loc === 'http://henryfreel.com/' || loc === 'http://henryfreel.com/?utm_source=designernews') {
		// $('body').addClass('grey-page');
		$('body').css("background-color", "#efefef");
	} else {
		// $('body').removeClass('grey-page');
		$('body').css("background-color", "#ffffff");
	}

	// PARALLAX SCROLL

    var $bgobj = $('#about'); // assigning the object
    
    $(window).scroll(function() {

    	var yPos = 0;

    	if( /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ) {
    		yPos = ($(window).scrollTop() / 2);
    	} else {
    		yPos = -($(window).scrollTop() / 5);
    	}
        
        // Put together our final background position
        var coords = '50% '+ yPos + 'px';

        // Move the background
        $bgobj.css({ backgroundPosition: coords });
    }); 

    // NEXT ARTICLE

    // $(".next-case-study").velocity("fadeIn", { duration: 1500 })

    var isShowing = false;

    $(window).scroll(function() {
        if ($(window).scrollTop() + $(window).height() === $(document).height()) {

        	$(".next-case-study").velocity({
        	    right: "-50px",
        	}, [0.175, 0.885, 0.29, 1.1]);

            isShowing = true;
        }

		else if (isShowing === true && $(window).scrollTop() + $(window).height() <= $(document).height() * 0.9) {

			$(".next-case-study").velocity({
			    right: "-350px",
			}, {
			    duration: 200, 
			    easing: "ease-out"
			});

			isShowing = false;
		}
    });

	// $('#about').each(function() {
	// 	var off = $(this).offset().top
	// 	$(this).data('orig-offset', off);
	// });

 //    $(window).scroll(function(){
 //        var scrollTop = $(window).scrollTop();

 //         $('#about').each(function(){
 //          var off = $(this).data('orig-offset');
          
           
 //          if (scrollTop >= off) {
 //            var translate =  (scrollTop - off) / $(window).height() * 200;
 //            console.log(translate);
 //            $(this).css({transform: 'translateY(' + translate +'%)'});
 //          }
 //         });
 //      });

});