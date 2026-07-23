$(document).ready(function() {

    $('.fanboxy').each(function() {
        $(this).attr('href', $(this).children('img').attr('src'));
    });
    $('.fanboxy').fancybox();


    $(function() {
        let header = $('.header-box');
        let hederHeight = header.height(); 

        $(window).scroll(function() {
          if($(this).scrollTop() > 1) {
           header.addClass('header_fixed');
           $('body').css({
              'paddingTop': hederHeight+'px' 
           });
          } else {
           header.removeClass('header_fixed');
           $('body').css({
            'paddingTop': 0 
           })
          }
        });
    });

    if($('.maincont').hasClass('flex-column') || $('.maincont').hasClass('flex-column-reverse')){
        $('.contbl').css('flex-direction','row');
        $('.contbl--item').css('width','25%');
        $('.maincont iframe').css('height','400px');
    }

});

document.addEventListener('DOMContentLoaded', function() {
    const mpic = document.querySelector('.mpic');
    const myHeight = mpic.naturalHeight;
    const myWidth = mpic.naturalWidth;

    if (myHeight === myWidth) {
        if (myWidth > 600) {
            mpic.style.width = '50%';
        }
    } else if (myHeight > myWidth) {
        if (myHeight < 2000 && myHeight > 700) {
            mpic.style.width = '25%';
        } else if (myHeight < 700 && myHeight > 500) {
            mpic.style.width = '50%';
        }
    } else {
        mpic.style.width = '100%';
        if (myWidth < 600) {
            mpic.style.width = '500px';
        }
    }
});
