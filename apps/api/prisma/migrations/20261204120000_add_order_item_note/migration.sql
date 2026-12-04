-- Ghi chú cho từng món trong đơn (ví dụ "ít đá, ít ngọt"), không bắt buộc
ALTER TABLE "OrderItem" ADD COLUMN "note" TEXT;
