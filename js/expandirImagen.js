document.addEventListener("scroll", function () {
    const images = document.querySelectorAll(".contImgExp img");
    const scrollY = window.scrollY;
    
    images.forEach(img => {
        const triggerPoint = img.offsetTop - window.innerHeight / 2;

        if (scrollY > triggerPoint) {
            img.classList.add("scroll-expand");
        } else {
            img.classList.remove("scroll-expand");
        }
    });
});