$(function(){

    // Current navigation highlighting

    var current =
        window.location.pathname.split('/').pop()
        || 'index.html';


    $('.navbar-nav .nav-link').each(function(){

        if($(this).attr('href') === current){

            $(this).addClass('active');

        }

    });



    // Bootstrap gallery modal

    $('.gallery-item').on('click', function(){

        $('#modalGalleryImage').attr(
            'src',
            $(this).data('img')
        );

    });



    // jQuery UI Component 1
    // Coaching FAQ Accordion

    if($('#swimAccordion').length){

        $('#swimAccordion').accordion({

            collapsible: true,

            heightStyle: 'content',

            active: false

        });

    }



    // jQuery UI Component 2
    // Registration Datepicker

    if($('#startDate').length){

        $('#startDate').datepicker({

            minDate: 0,

            dateFormat: 'mm/dd/yy'

        });

    }



    // Coupon claim using localStorage

    function renderCoupons(){

        var codes =
            JSON.parse(
                localStorage.getItem(
                    'splashesCoupons'
                ) || '[]'
            );


        if($('#claimedCoupons').length){

            $('#claimedCoupons').text(

                codes.length

                ? 'Claimed coupons: '
                  + codes.join(', ')

                : 'No coupons claimed yet.'

            );

        }

    }



    $('.claim-coupon').on('click', function(){

        var code =
            $(this).data('code');


        var codes =
            JSON.parse(
                localStorage.getItem(
                    'splashesCoupons'
                ) || '[]'
            );


        if(codes.indexOf(code) === -1){

            codes.push(code);


            localStorage.setItem(

                'splashesCoupons',

                JSON.stringify(codes)

            );

        }


        $(this)
            .text('Claimed ✓')
            .prop('disabled', true);


        renderCoupons();

    });


    renderCoupons();



    // Contact form validation

    $('#contactForm').on('submit', function(e){

        e.preventDefault();


        if(this.checkValidity() === false){

            e.stopPropagation();

            $(this).addClass(
                'was-validated'
            );

            return;

        }


        $('#contactSuccess')
            .removeClass('d-none');


        this.reset();


        $(this).removeClass(
            'was-validated'
        );

    });



    // Copy most recently claimed coupon
    // into the registration form

    if($('#couponCode').length){

        var codes =
            JSON.parse(
                localStorage.getItem(
                    'splashesCoupons'
                ) || '[]'
            );


        if(codes.length){

            $('#couponCode').val(

                codes[
                    codes.length - 1
                ]

            );

        }

    }

});