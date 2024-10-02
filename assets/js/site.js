// noinspection DuplicatedCode
$(document).ready(function () {
    $('.tabs').tabs();
})
$(document).ready(function(){
    $('.modal').modal();
});
$(document).ready(function(){
    $('.tooltipped').tooltip();
});
$(document).ready(function(){
    $('.sidenav').sidenav();
});

$('.nav-anchor').click(function () {
    const elem = $(this);
    const side_tabs =  Array.from(document.querySelectorAll('.sidenav-anchor'))
    side_tabs.filter(function (e) {
        return !e.id.includes(elem.attr('id'));
    }).forEach(function (e) {
        e.classList.remove('active');
    });
    side_tabs.filter(function (e) {
        return e.id.includes(elem.attr('id'));
    })[0].classList.add('active');
});

$('.sidenav-anchor').click(function () {
    const elem = $(this);
    elem.addClass('active');
    const tabs_instance = M.Tabs.getInstance($('.tabs'));
    const nav_elem = Array.from(document.querySelectorAll('.nav-anchor')).filter(function (e) {
        return elem.attr('id').includes(e.id);
    })[0];
    console.log(nav_elem);
    tabs_instance.select(nav_elem.href.split("/")[3].substring(1));
});

function whichTransitionEvent(){
    let t;
    const el = document.createElement('fakeelement');
    const transitions = {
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

$('.card-growable').click(function() {
    const elem = $(this);
    const tab = $('#projects');
    const transitionEvent = whichTransitionEvent();

    if(elem.hasClass('card-preview')) {
        // Setup
        const fullSized = Array.from(document.querySelectorAll('.card-shrunk')).filter(function (e) {
            return e.id.includes(elem.attr('id'));
        })[0];
        const cols = Array.from(document.querySelectorAll('.project-show'));
        // 5. Hide Columns
        const hideColumns = function () {
            tab.find('.project-hide').each(function (i, e) {
                e.classList.add('hide');
            });
            tab.off(transitionEvent, hideColumns);
        }
        // 3. Grow Full Card & Shrink Columns
        const animateCards = function () {
            // 4. Wait For Animation - Transition Event Listener
            tab.on(transitionEvent, hideColumns);
            fullSized.classList.add('card-full');
            fullSized.classList.remove('card-shrunk');
            cols.forEach(function (e) {
                if(!e.children.namedItem(elem.attr('id'))) {
                    e.classList.add('project-hide');
                    e.classList.remove('project-show');
                }
                e.classList.remove('m6');
            });
            cardDisplayedObserver.unobserve(fullSized);
        }
        let cardDisplayedObserver = new IntersectionObserver(animateCards, {
            root: null,
            rootMargin: "0px",
            threshold: 1.0,
        })
        // 2. Wait For Full Card To Un-hide - Intersection Observer
        cardDisplayedObserver.observe(fullSized);
        // Put at end of other animation wait?
        // 1. Swap Cards
        elem.addClass('hide');
        fullSized.classList.remove('hide');
    } else {
        // Setup
        const cols = Array.from(document.querySelectorAll('.project'));
        const preview = Array.from(document.querySelectorAll('.card-preview')).filter(function (e) {
            return elem.attr('id').includes(e.id);
        })[0];
        // 5. Swap Cards
        const swapCards = function () {
            elem.addClass('hide');
            preview.classList.remove('hide');
            tab.off(transitionEvent, swapCards);
        }
        // 3. Grow columns & Shrink Project
        const animateCards = function () {
            // 4. Wait For Animation
            tab.on(transitionEvent, swapCards);
            elem.addClass('card-shrunk');
            elem.removeClass('card-full');
            tab.find('.project').each(function (i, e) {
                e.classList.add('project-show');
                e.classList.remove('project-hide');
                e.classList.add('m6');
            });
        }
        // 1. Show Columns
        cols.forEach(function (e) {
            e.classList.remove('hide');
        });
        // 2. Wait For Columns To Show
        while ($("#"+cols[0].id).css('display') === "none"){
            //do nothing
        }
        animateCards();
    }
});