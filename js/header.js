const lines = document.querySelector(".header__lines");
const menu = document.querySelector(".mobile-menu");
const close = document.querySelector(".mobile-menu__close");
const links = document.querySelectorAll(".mobile-menu__nav a");

lines.addEventListener("click", () => {
    menu.classList.add("is-open");
});

close.addEventListener("click", () => {
    menu.classList.remove("is-open");
});

links.forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("is-open");
    });
});

const productsViewport = document.querySelector(".products__viewport");
const productsList = document.querySelector(".products__list");
const productsDots = document.querySelectorAll(".products__dot");

let currentProduct = 0;
let direction = 0;
let moving = false;
let touchStart = 0;

async function moveProducts(side) {
    if (moving || window.innerWidth >= 1200) return;

    moving = true;

    const card = productsList.firstElementChild;
    const gap = parseFloat(getComputedStyle(productsList).columnGap);
    const distance = card.offsetWidth + gap;

    const duration = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches ? 0 : 400;

    if (side === 1) {
        await productsList.animate(
            [
                { transform: "translateX(0)" },
                { transform: `translateX(-${distance}px)` }
            ],
            {
                duration: duration,
                easing: "ease-in-out"
            }
        ).finished;

        productsList.append(productsList.firstElementChild);

        currentProduct++;
    } else {
        productsList.prepend(productsList.lastElementChild);

        await productsList.animate(
            [
                { transform: `translateX(-${distance}px)` },
                { transform: "translateX(0)" }
            ],
            {
                duration: duration,
                easing: "ease-in-out"
            }
        ).finished;

        currentProduct--;
    }

    currentProduct =
        (currentProduct + productsDots.length) % productsDots.length;

    productsDots.forEach((dot, index) => {
        dot.classList.toggle(
            "products__dot--active",
            index === currentProduct
        );
    });

    moving = false;
}

productsViewport.addEventListener("mousemove", (event) => {
    const rect = productsViewport.getBoundingClientRect();
    const x = event.clientX - rect.left;

    if (x > rect.width * 0.75) {
        direction = 1;
    } else if (x < rect.width * 0.25) {
        direction = -1;
    } else {
        direction = 0;
    }
});

productsViewport.addEventListener("mouseleave", () => {
    direction = 0;
});

setInterval(() => {
    if (direction !== 0) {
        moveProducts(direction);
    }
}, 700);

productsViewport.addEventListener("touchstart", (event) => {
    touchStart = event.touches[0].clientX;
}, { passive: true });

productsViewport.addEventListener("touchend", (event) => {
    const touchEnd = event.changedTouches[0].clientX;

    if (touchStart - touchEnd > 40) {
        moveProducts(1);
    }

    if (touchEnd - touchStart > 40) {
        moveProducts(-1);
    }
});

const reviewViewport = document.querySelector(".chocolate__viewport");
const reviewCards = document.querySelectorAll(".chocolate__item");
const reviewDots = document.querySelectorAll(".chocolate__dot");

reviewDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        reviewViewport.scrollTo({
            left: reviewCards[index].offsetLeft -
                  reviewCards[0].offsetLeft,
            behavior: "smooth"
        });
    });
});

reviewViewport.addEventListener("scroll", () => {
    const distance =
        reviewCards[1].offsetLeft -
        reviewCards[0].offsetLeft;

    const index = Math.round(
        reviewViewport.scrollLeft / distance
    );

    reviewDots.forEach((dot, i) => {
        dot.classList.toggle(
            "chocolate__dot--active",
            i === index
        );
    });
});

