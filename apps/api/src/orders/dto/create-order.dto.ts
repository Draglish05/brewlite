import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import { SIZES, TOPPINGS } from '../pricing';

export class OrderItemDto {
  @IsInt({ message: 'Mã sản phẩm không hợp lệ' })
  productId: number;

  @IsIn(SIZES, { message: 'Size không hợp lệ' })
  size: string;

  @IsArray()
  @IsIn(TOPPINGS, { each: true, message: 'Topping không hợp lệ' })
  toppings: string[];

  @IsInt()
  @Min(1, { message: 'Số lượng tối thiểu là 1' })
  @Max(20, { message: 'Số lượng tối đa là 20' })
  qty: number;

  // Ghi chú cho quầy, ví dụ "ít đá, ít ngọt"
  @IsOptional()
  @IsString({ message: 'Ghi chú không hợp lệ' })
  @MaxLength(100, { message: 'Ghi chú tối đa 100 ký tự' })
  note?: string;
}

export class CreateOrderDto {
  @IsArray()
  @ArrayMinSize(1, { message: 'Giỏ hàng đang trống' })
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items: OrderItemDto[];

  @IsOptional()
  @IsString()
  promoCode?: string;
}
