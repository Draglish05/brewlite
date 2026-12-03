// Một định dạng tiền cho cả web, ví dụ 40.000đ
export function formatPrice(value: number) {
  return `${value.toLocaleString('vi-VN')}đ`;
}
