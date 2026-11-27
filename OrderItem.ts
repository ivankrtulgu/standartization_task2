import { Money } from "./Money";
import { Product } from "./Product";

// Сущность внутри агрегата Order: товарная позиция.

export interface ReadonlyOrderItem {
  getProduct(): Product;
  getQuantity(): number;
  getTotal(): Money;
}

export class OrderItem implements ReadonlyOrderItem {
  static readonly MAX_QUANTITY = 5;

  private readonly product: Product;
  private quantity: number;

  constructor(product: Product, quantity: number) {
    this.assertQuantity(quantity);
    this.product = product;
    this.quantity = quantity;
  }

  getProduct(): Product {
    return this.product;
  }

  getQuantity(): number {
    return this.quantity;
  }

  getTotal(): Money {
    return this.product.getPrice().multiply(this.quantity);
  }

  add(quantity: number): void {
    this.assertQuantity(quantity);
    this.assertQuantity(this.quantity + quantity);
    this.quantity += quantity;
  }

  remove(quantity: number): void {
    this.assertQuantity(quantity);
    if (quantity > this.quantity) {
      throw new Error("Нельзя удалить больше товара, чем есть в позиции");
    }
    if (quantity === this.quantity) {
      throw new Error("Позиция станет пустой — удалите её из заказа");
    }
    this.quantity -= quantity;
  }

  private assertQuantity(quantity: number): void {
    if (
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > OrderItem.MAX_QUANTITY
    ) {
      throw new Error(
        `В позиции должно быть от 1 до ${OrderItem.MAX_QUANTITY} товаров`,
      );
    }
  }
}
