export const slugify = (text: any) => {
  const nonAccentText = text
    .toLowerCase()
    .normalize("NFD") // Chia tách ký tự thành cơ bản và dấu
    .replace(/[\u0300-\u036f]/g, ""); // Loại bỏ các ký tự dấu

  return nonAccentText
    .replace(/đ/g, "d") // Xử lý riêng ký tự 'đ'
    .replace(/[^\w\s-]/g, "") // Loại bỏ các ký tự không phải chữ, số, khoảng trắng hoặc gạch ngang
    .replace(/[\s_-]+/g, "-") // Thay thế khoảng trắng, dấu gạch dưới bằng dấu gạch ngang
    .replace(/^-+|-+$/g, ""); // Loại bỏ gạch ngang ở đầu và cuối
};
