document.addEventListener("DOMContentLoaded", () => {
  // 🔹 Nút Login/Register (demo alert)
  const buttons = document.querySelectorAll(".auth .btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      alert("Chức năng đang phát triển!");
    });
  });

  // 🔹 Auto carousel reviews
  const reviewList = document.querySelector(".review-list");
  if (reviewList) {
    let scrollAmount = 0;
    function autoScroll() {
      scrollAmount += 1;
      if (scrollAmount >= reviewList.scrollWidth - reviewList.clientWidth) {
        scrollAmount = 0;
      }
      reviewList.scrollTo({
        left: scrollAmount,
        behavior: "smooth"
      });
    }
    setInterval(autoScroll, 50);
  }

  // 🔹 Hiệu ứng fade-in cho features
  const features = document.querySelectorAll(".feature");
  function showFeatures() {
    const triggerBottom = window.innerHeight * 0.8;
    features.forEach(f => {
      const boxTop = f.getBoundingClientRect().top;
      if (boxTop < triggerBottom) {
        f.classList.add("visible");
      }
    });
  }
  window.addEventListener("scroll", showFeatures);
  showFeatures(); // gọi ngay để hiển thị những phần đang trong màn hình
});
