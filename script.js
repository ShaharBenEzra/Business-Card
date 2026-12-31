$(function(){
    $('.list button[data-target]').click(function(){
        var target = $(this).data('target');
        window.setTimeout(function() {
            $('.' + target).slideToggle();
        }, 300);
    });
    $('.btn-close').click(function(){
        $('.list-content').hide(300);
    });
});
