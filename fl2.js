onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");
    clearTimeout(c);
  }, 1000);
};

// Đặt mật khẩu chính xác
const correctPassword = "09112011";

// Đặt link bạn muốn chuyển hướng đến khi mật khẩu đúng
const redirectLink = "sinhnhat2.html"; // Ví dụ: "https://google.com" hoặc tên tệp HTML khác

document.getElementById("submitBtn").addEventListener("click", () => {
  const input = document.getElementById("passwordInput").value;
  const msg = document.getElementById("message");

  if (input === correctPassword) {
    // 1. Thông báo thành công
    msg.textContent = "Mật khẩu đúng!...";
    msg.style.color = "lime";

    // 2. Chuyển hướng sau 1 giây
    setTimeout(() => {
      window.location.href = redirectLink;
    }, 1000); // Chuyển hướng sau 1 giây (1000ms) để người dùng kịp thấy thông báo
  } else {
    // Thông báo lỗi nếu sai mật khẩu
    msg.textContent = "Sai mật khẩu!";
    msg.style.color = "red";
  }
});
