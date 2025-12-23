window.addEventListener("scroll", () => {
    const y = window.scrollY;

    document.querySelector(".one").style.transform =
        `translateY(${y * 0.2}px)`;

    document.querySelector(".two").style.transform =
        `translateY(${y * 0.4}px)`;

    document.querySelector(".three").style.transform =
        `translateY(${y * 0.6}px)`;

    const lines = document.querySelectorAll(".line");

    lines.forEach((line, index) => {
        const revealPoint = index * 250 + 100;
        line.style.opacity = y > revealPoint ? 1 : 0;
    });
});