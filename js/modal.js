
const buyModal = document.querySelector("#buy-modal");
const reviewModal = document.querySelector("#review-modal");
const subscribeModal = document.querySelector("#subscribe-modal");
const successModal = document.querySelector("#success-modal");

function openModal(modal) {
    if (modal && !modal.open) {
        modal.showModal();
        document.body.style.overflow = "hidden";
    }
}

function connectModal(selector, modal) {
    document.querySelectorAll(selector).forEach(button => {
        button.addEventListener("click", () => {
            openModal(modal);
        });
    });
}

connectModal(
    ".top__btn, .about__btn:first-of-type",
    buyModal
);

connectModal(
    ".chocolate__btn",
    reviewModal
);

connectModal(
    ".exploring__btn",
    subscribeModal
);

document.querySelectorAll("dialog").forEach(modal => {
    const closeButton = modal.querySelector(
        ".modal__close, .subscribe-modal__close, .success-modal__close"
    );

    if (closeButton) {
        closeButton.addEventListener("click", () => {
            modal.close();
        });
    }

    modal.addEventListener("click", event => {
        const rect = modal.getBoundingClientRect();

        if (
            event.target === modal &&
            (
                event.clientX < rect.left ||
                event.clientX > rect.right ||
                event.clientY < rect.top ||
                event.clientY > rect.bottom
            )
        ) {
            modal.close();
        }
    });

    modal.addEventListener("close", () => {
        if (!document.querySelector("dialog[open]")) {
            document.body.style.overflow = "";
        }
    });
});

if (buyModal) {
    const modalWeights = buyModal.querySelectorAll(".modal__weight");
    const modalViewport = buyModal.querySelector(".modal__viewport");
    const modalCards = buyModal.querySelectorAll(".modal__item");
    const modalDots = buyModal.querySelectorAll(".modal__dot");

    modalWeights.forEach(button => {
        button.addEventListener("click", () => {
            modalWeights.forEach(item => {
                item.classList.remove("is-selected");
            });

            button.classList.add("is-selected");
        });
    });

    if (modalViewport && modalCards.length > 1) {
        modalDots.forEach((dot, index) => {
            dot.addEventListener("click", () => {
                if (!modalCards[index]) return;

                const distance =
                    modalCards[index].offsetLeft -
                    modalCards[0].offsetLeft;

                modalViewport.scrollTo({
                    left: distance,
                    behavior: "smooth"
                });
            });
        });

        modalViewport.addEventListener("scroll", () => {
            const distance =
                modalCards[1].offsetLeft -
                modalCards[0].offsetLeft;

            if (!distance) return;

            const index = Math.round(
                modalViewport.scrollLeft / distance
            );

            modalDots.forEach((dot, i) => {
                dot.classList.toggle(
                    "modal__dot--active",
                    i === index
                );
            });
        });
    }
}

function showSuccess(modal, title, text) {
    modal.close();

    if (!successModal) return;

    successModal.querySelector(
        ".success-modal__title"
    ).textContent = title;

    successModal.querySelector(
        ".success-modal__text"
    ).textContent = text;

    openModal(successModal);
}

if (buyModal) {
    buyModal.querySelector("form").addEventListener("submit", event => {
        event.preventDefault();

        showSuccess(
            buyModal,
            "THANK YOU!",
            "Thank you for your interest in our chocolate!"
        );

        event.target.reset();

        buyModal.querySelectorAll(".modal__weight").forEach(item => {
            item.classList.remove("is-selected");
        });
    });
}

if (reviewModal) {
    reviewModal.querySelector("form").addEventListener("submit", event => {
        event.preventDefault();

        showSuccess(
            reviewModal,
            "THANK YOU!",
            "Thank you for sharing your review with us!"
        );

        event.target.reset();
    });
}

if (subscribeModal) {
    subscribeModal.querySelector("form").addEventListener("submit", event => {
        event.preventDefault();

        showSuccess(
            subscribeModal,
            "THANK YOU!",
            "Thank you for subscribing to our newsletter!"
        );

        event.target.reset();
    });
}
