import { Money } from "./Money";

// Сущность каталога: товар.

export class Product {
  private readonly sku: string;
  private readonly name: string;
  private readonly price: Money;

  constructor(sku: string, name: string, price: Money) {
    if (sku.trim() === "") {
      throw new Error("Артикул товара обязателен");
    }
    if (name.trim() === "") {
      throw new Error("Наименование товара обязательно");
    }
    if (!price.isPositive()) {
      throw new Error("Цена товара должна быть больше нуля");
    }

    this.sku = sku;
    this.name = name;
    this.price = price;
    Object.freeze(this);
  }

  getSku(): string {
    return this.sku;
  }

  getName(): string {
    return this.name;
  }

  getPrice(): Money {
    return this.price;
  }

  equals(other: Product): boolean {
    return this.sku === other.getSku();
  }
}
