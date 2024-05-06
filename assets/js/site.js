$(document).ready(function(){
    $('.tabs').tabs();
})
$(document).ready(function(){
    $('.modal').modal();
})

function whichTransitionEvent(){
    var t;
    var el = document.createElement('fakeelement');
    var transitions = {
        'transition':'transitionend',
        'OTransition':'oTransitionEnd',
        'MozTransition':'transitionend',
        'WebkitTransition':'webkitTransitionEnd'
    }

    for(t in transitions){
        if( el.style[t] !== undefined ){
            return transitions[t];
        }
    }
}


$('.card-growable').click(function(){
    //Grow From Preview To Extended
    const elem = $(this);
    const tab = $('#projects');

    if(elem.hasClass('card-preview')){
        const transitionEvent = whichTransitionEvent();
        const transitions = Array.from(document.querySelectorAll('.card-growable'));
        const fullsized = Array.from(document.querySelectorAll('.card-shrunk')).filter(function (e) {
            return e.id.includes(elem.attr('id'));
        })[0];
        const switchCard = function() {
            fullsized.classList.remove('card-shrunk');
            fullsized.classList.add('card-full');
            tab.find('.project').each(function(i, e) {
                e.classList.remove('m6');
                if($(e).children('#'+elem.attr('id')).length === 0) {
                    e.classList.remove('s12');
                    e.classList.remove('col');
                    e.classList.add('hide');
                }
            });
            elem.addClass('hide');
            fullsized.classList.remove('hide');
            elem.off(transitionEvent, switchCard);
        }
        elem.on(transitionEvent, switchCard);
        const shrinkList = transitions.filter(function (e) {
            return !(e.id.includes(elem.attr('id')) || e.classList.contains('card-shrunk') || e.classList.contains('card-full'));
        });
        shrinkList.forEach(function (e) {
            e.classList.remove('card-preview');
            e.classList.add('card-hide');
        });
        elem.removeClass('card-preview');
        elem.addClass('card-extended');
    } else {
        const transitionEvent = whichTransitionEvent();
        const transitions = Array.from(document.querySelectorAll('.card-growable'));
        const preview = Array.from(document.querySelectorAll('.card-extended')).filter(function (e) {
            return elem.attr('id').includes(e.id);
        })[0];
        const switchBack = function() {
            console.log("Switching Cards Back");
            preview.classList.remove('card-extended');
            preview.classList.add('card-preview');
            tab.find('.project').each(function(i, e) {
                e.classList.add('col');
                e.classList.add('s12');
                e.classList.add('m6');
                e.classList.remove('hide');
            });
            elem.addClass('hide');
            preview.classList.remove('hide');
            elem.off(transitionEvent, switchBack);
        }
        elem.on(transitionEvent, switchBack);
        const growList = transitions.filter(function (e) {
            return !(elem.attr('id').includes(e.id) || e.classList.contains('card-shrunk') || e.classList.contains('card-full'));
        });
        growList.forEach(function (e) {
            e.classList.remove('card-hide');
            e.classList.add('card-preview');
        });
        elem.removeClass('card-full');
        elem.addClass('card-shrunk');
    }
});
