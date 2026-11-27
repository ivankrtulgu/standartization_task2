import { Money } from "./Money";
import { OrderItem, ReadonlyOrderItem } from "./OrderItem";
import { Product } from "./Product";

// Корень агрегата: заказ покупателя.

export class Order {
  static readonly MAX_ITEMS = 10;

  private readonly items = new Map<string, OrderItem>();
  private readonly id: string;
  private readonly customerId: string;
  private readonly discountThreshold: number;
  private readonly discountPercent: number;

  constructor(
    id: string,
    customerId: string,
    discountThreshold = 10000,
    discountPercent = 5,
  ) {
    if (id.trim() === "" || customerId.trim() === "") {
      throw new Error("Нужны идентификаторы заказа и покупателя");
    }
    if (!Number.isFinite(discountThreshold) || discountThreshold < 0) {
      throw new Error("Порог скидки должен быть неотрицательным числом");
    }
    if (
      !Number.isFinite(discountPercent) ||
      discountPercent < 0 ||
      discountPercent > 100
    ) {
      throw new Error("Процент скидки должен быть от 0 до 100");
    }

    this.id = id;
    this.customerId = customerId;
    this.discountThreshold = discountThreshold;
    this.discountPercent = discountPercent;
  }

  getId(): string {
    return this.id;
  }

  getCustomerId(): string {
    return this.customerId;
  }

  getItems(): readonly ReadonlyOrderItem[] {
    return Object.freeze([...this.items.values()]);
  }

  getItemsCount(): number {
    return this.items.size;
  }

  getItem(sku: string): ReadonlyOrderItem | undefined {
    return this.items.get(sku);
  }

  getProductQuantity(sku: string): number {
    return this.getItem(sku)?.getQuantity() ?? 0;
  }

  hasProduct(sku: string): boolean {
    return this.items.has(sku);
  }

  getTotal(): Money {
    let total: Money | undefined;

    for (const item of this.items.values()) {
      total = total === undefined ? item.getTotal() : total.add(item.getTotal());
    }

    return total ?? new Money(0);
  }

  getDiscountedTotal(): Money {
    const total = this.getTotal();

    if (!this.isDiscountApplicable(total)) {
      return total;
    }

    return total.applyDiscount(this.discountPercent);
  }

  hasDiscount(): boolean {
    return this.isDiscountApplicable(this.getTotal());
  }

  getDiscountAmount(): Money {
    return this.getTotal().subtract(this.getDiscountedTotal());
  }

  addProduct(product: Product, quantity: number): void {
    const sku = product.getSku();
    const existingItem = this.items.get(sku);

    // Одинаковые товары объединяются в одну позицию по артикулу.
    if (existingItem !== undefined) {
      existingItem.add(quantity);
      return;
    }

    if (this.items.size >= Order.MAX_ITEMS) {
      throw new Error(
        `В заказе не может быть больше ${Order.MAX_ITEMS} товарных позиций`,
      );
    }

    this.items.set(sku, new OrderItem(product, quantity));
  }

  removeProduct(sku: string, quantity: number): void {
    const item = this.items.get(sku);

    if (item === undefined) {
      throw new Error("Такого товара нет в заказе");
    }

    if (
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > item.getQuantity()
    ) {
      throw new Error("Нельзя удалить такое количество товара");
    }

    if (quantity === item.getQuantity()) {
      this.items.delete(sku);
      return;
    }

    item.remove(quantity);
  }

  private isDiscountApplicable(total: Money): boolean {
    return total.isGreaterThan(
      new Money(this.discountThreshold, total.getCurrency()),
    );
  }
}
