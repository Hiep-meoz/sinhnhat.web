document.addEventListener("DOMContentLoaded", (event) => {
  const container = document.getElementById("effects-container");
  const items = ["🌸", "🐻", "❤️"]; // Danh sách các Emoji
  const totalItems = 50; // Số lượng phần tử rơi tối đa

  function createFallingItem() {
    // Chọn ngẫu nhiên 1 trong 3 emoji
    const item = document.createElement("div");
    item.classList.add("falling-item");
    item.textContent = items[Math.floor(Math.random() * items.length)];

    // Vị trí ngẫu nhiên
    const size = Math.random() * 30 + 15; // Kích thước từ 15px đến 45px
    item.style.fontSize = size + "px";
    item.style.left = Math.random() * 100 + "vw";

    // Thời gian và độ trễ ngẫu nhiên cho animation
    item.style.animationDuration = Math.random() * 10 + 5 + "s"; // Rơi trong 5-15 giây
    item.style.animationDelay = Math.random() * 5 + "s";

    container.appendChild(item);

    // Xóa phần tử khi nó rơi ra khỏi màn hình để tối ưu hiệu suất
    item.addEventListener("animationend", () => {
      item.remove();
    });
  }

  // Tạo các phần tử rơi ban đầu
  for (let i = 0; i < totalItems; i++) {
    createFallingItem();
  }

  // Liên tục tạo thêm các phần tử rơi
  setInterval(createFallingItem, 1000); // Tạo thêm một phần tử mỗi giây

  // --- CODE XỬ LÝ NÚT BẤM VÀ PHÁT VIDEO ---
  const playButton = document.getElementById("play-button");
  const bgVideo = document.getElementById("bg-video");

  // Kiểm tra nếu nút bấm tồn tại
  if (playButton) {
    playButton.addEventListener("click", () => {
      // 1. BẮT ĐẦU PHÁT VIDEO VÀ ÂM THANH
      bgVideo.play().catch((error) => {
        console.error("Lỗi khi cố gắng phát video/âm thanh:", error);
      });

      // 2. ẨN NÚT BẤM ĐI
      playButton.style.display = "none";
    });
  }
  // ----------------------------------------
});
