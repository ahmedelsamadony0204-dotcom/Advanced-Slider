var imgList = Array.from(document.querySelectorAll(".item img"));
var fixedBox = document.getElementById("fixedBox");
var innerImg = document.getElementById("innerImg");
var closeBtn = document.getElementById("closeBtn");
var rightBtn = document.getElementById("rightBtn");
var leftBtn = document.getElementById("leftBtn");
var currentIndex = null;

for (var i = 0; i < imgList.length; i++) {
    imgList[i].addEventListener("click", function (e) {
        fixedBox.classList.replace("d-none", "d-flex");
        var clickImage = e.target;
        currentIndex = imgList.indexOf(clickImage); // تحديد الصورة الحالية
        var imgSrc = clickImage.getAttribute("src");
        innerImg.setAttribute("src", imgSrc);
    });
}

closeBtn.addEventListener("click", closeSlider);
function closeSlider() {
    fixedBox.classList.replace("d-flex", "d-none");
}

rightBtn.addEventListener("click", function () {
    if (currentIndex !== null) slider(1);
});
leftBtn.addEventListener("click", function () {
    if (currentIndex !== null) slider(-1);
});

function slider(steps) {
    currentIndex = currentIndex + steps;
    if (currentIndex == imgList.length) {
        currentIndex = 0;
    } else if (currentIndex < 0) {
        currentIndex = imgList.length - 1;
    }
    var imgSrc = imgList[currentIndex].getAttribute("src");
    innerImg.setAttribute("src", imgSrc);
}

document.addEventListener("keydown", function (e) {
    if (fixedBox.classList.contains("d-flex")) {
        if (e.key == "ArrowRight") slider(1);
        if (e.key == "ArrowLeft") slider(-1);
        if (e.key == "Escape") closeSlider();
    }
});
