// Объект-значение: денежная сумма с валютой.

export class Money {
  private readonly kopecks: number;
  private readonly currency: string;

  constructor(amount: number, currency = "RUB") {
    if (!Number.isFinite(amount) || amount < 0) {
      throw new Error("Сумма должна быть конечным неотрицательным числом");
    }
    if (currency.trim() === "") {
      throw new Error("Валюта обязательна");
    }

    this.kopecks = Math.round(amount * 100);
    this.currency = currency;
    Object.freeze(this);
  }

  getAmount(): number {
    return this.kopecks / 100;
  }

  getCurrency(): string {
    return this.currency;
  }

  add(other: Money): Money {
    this.assertSameCurrency(other);
    return Money.fromKopecks(this.kopecks + other.kopecks, this.currency);
  }

  subtract(other: Money): Money {
    this.assertSameCurrency(other);

    const result = this.kopecks - other.kopecks;
    if (result < 0) {
      throw new Error("Результат вычитания не может быть отрицательным");
    }

    return Money.fromKopecks(result, this.currency);
  }

  multiply(factor: number): Money {
    if (!Number.isFinite(factor) || factor < 0) {
      throw new Error("Множитель должен быть конечным неотрицательным числом");
    }
    return Money.fromKopecks(Math.round(this.kopecks * factor), this.currency);
  }

  applyDiscount(percent: number): Money {
    if (!Number.isFinite(percent) || percent < 0 || percent > 100) {
      throw new Error("Процент скидки должен быть от 0 до 100");
    }
    return Money.fromKopecks(
      Math.round(this.kopecks * (1 - percent / 100)),
      this.currency,
    );
  }

  isGreaterThan(other: Money): boolean {
    this.assertSameCurrency(other);
    return this.kopecks > other.kopecks;
  }

  isPositive(): boolean {
    return this.kopecks > 0;
  }

  equals(other: Money): boolean {
    return this.kopecks === other.kopecks && this.currency === other.currency;
  }

  toString(): string {
    return `${(this.kopecks / 100).toFixed(2)} ${this.currency}`;
  }

  private assertSameCurrency(other: Money): void {
    if (this.currency !== other.currency) {
      throw new Error("Нельзя складывать суммы в разных валютах");
    }
  }

  private static fromKopecks(kopecks: number, currency: string): Money {
    if (!Number.isSafeInteger(kopecks) || kopecks < 0) {
      throw new Error("Некорректная сумма в копейках");
    }
    return new Money(kopecks / 100, currency);
  }
}
