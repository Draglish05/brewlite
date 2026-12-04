export type OrderItem = {
  id: number;
  size: string;
  toppings: string[];
  note: string | null;
  qty: number;
  lineTotal: number;
  product: { name: string };
};

export type Order = {
  id: number;
  status: string;
  subtotal: number;
  discount: number;
  total: number;
  createdAt: string;
  items: OrderItem[];
};

export const STATUS_LABEL: Record<string, string> = {
  PENDING: 'Chờ thanh toán',
  PAID: 'Đã thanh toán',
  PREPARING: 'Đang pha chế',
  READY: 'Sẵn sàng nhận',
  COMPLETED: 'Hoàn tất',
  PAYMENT_FAILED: 'Thanh toán lỗi',
  CANCELLED: 'Đã hủy',
};

// Chấm màu cạnh trạng thái: xanh khi đã trả tiền, đỏ khi thanh toán lỗi, xám cho còn lại
export const STATUS_DOT: Record<string, string> = {
  PENDING: 'bg-fg-3',
  PAID: 'bg-positive',
  PREPARING: 'bg-positive',
  READY: 'bg-positive',
  COMPLETED: 'bg-positive',
  PAYMENT_FAILED: 'bg-negative',
  CANCELLED: 'bg-fg-3',
};

// Các bước của đơn đã thanh toán, đúng thứ tự trong máy trạng thái
export const PAID_STEPS = ['PAID', 'PREPARING', 'READY', 'COMPLETED'];
