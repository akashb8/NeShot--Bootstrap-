// counter design
document.addEventListener("DOMContentLoaded", () => {
    function counter(id, start, end, duration){
        let obj = document.getElementById(id),
        current = start,
        range = end - start,
        increment = end > start ? 1 : -1,
        step = Math.abs(Math.floor(duration /  range)),
        timer = setInterval(() => {
            current += increment;
            obj.textContent = current;
            if(current == end){
                clearInterval(timer);
            }
        }, step);
    }
    counter("count1", 0, 10, 2000);
    counter("count2", 100, 20, 3000);
    counter("count3", 0, 30, 4000);
    counter("count4", 0, 10, 2000);
});

// On Scroll Function
function setupStickyNavbarOnScroll() {
    let navBar = document.querySelector('.navbar-sticky');
    let scrollTopButton = document.querySelector("#scrollUp");
    window.onscroll = function () {
        var scroll = document.documentElement.scrollTop;
        if (navBar) {
            if (scroll >= 120) {
                navBar.classList.add("navbar-sticky-moved-up");
            } else {
                navBar.classList.remove("navbar-sticky-moved-up");
            }

            if (scroll >= 250) {
                navBar.classList.add("navbar-sticky-transitioned");
                if (scrollTopButton) {
                    scrollTopButton.classList.add('scrollActive');
                }
            } else {
                navBar.classList.remove("navbar-sticky-transitioned");
                if (scrollTopButton) {
                    scrollTopButton.classList.remove('scrollActive');
                }
            }
        // Add or remove the "navbar-sticky-on" class when the scroll position is beyond 500px
        if (scroll >= 500) {
            navBar.classList.add("navbar-sticky-on");
        } else {
            navBar.classList.remove("navbar-sticky-on");
        }
            }
        }
    }
setupStickyNavbarOnScroll();

//make for currenst year
const currentYearElement = document.getElementById('year');
  const year = new Date().getFullYear();
  currentYearElement.textContent = year;