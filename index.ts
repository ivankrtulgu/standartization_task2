import { Money } from "./Money";
import { Order } from "./Order";
import { Product } from "./Product";

// Примеры использования модели.

const cleanCode = new Product("BOOK-1", "Чистый код", new Money(2500));
const algorithms = new Product("BOOK-2", "Алгоритмы", new Money(4500));
const patterns = new Product("BOOK-3", "Паттерны проектирования", new Money(3000));

const order = new Order("ORDER-1", "CUSTOMER-1");

order.addProduct(cleanCode, 2);
order.addProduct(cleanCode, 1);
order.addProduct(algorithms, 1);

console.log(`Заказ: ${order.getId()}`);
console.log(`Покупатель: ${order.getCustomerId()}`);
console.log(`Позиций: ${order.getItemsCount()}`);
console.log(`Есть товар BOOK-2: ${order.hasProduct(algorithms.getSku())}`);

const cleanCodeItem = order.getItem(cleanCode.getSku());
console.log(`Позиция BOOK-1: ${cleanCodeItem?.getQuantity() ?? 0} шт.`);
console.log(
  `Количество BOOK-2: ${order.getProductQuantity(algorithms.getSku())}`,
);
console.log(`cleanCode.equals(cleanCode): ${cleanCode.equals(cleanCode)}`);
console.log(`cleanCode.equals(algorithms): ${cleanCode.equals(algorithms)}`);

for (const item of order.getItems()) {
  console.log(`${item.getProduct().getName()}: ${item.getQuantity()} шт.`);
}

console.log(`Сумма: ${order.getTotal().toString()}`);
console.log(`Скидка: ${order.hasDiscount()}`);
console.log(`Сумма скидки: ${order.getDiscountAmount().toString()}`);
console.log(`Сумма со скидкой: ${order.getDiscountedTotal().toString()}`);

order.removeProduct(cleanCode.getSku(), 1);
order.removeProduct(algorithms.getSku(), 1);
console.log(`После удаления: ${order.getDiscountedTotal().toString()}`);
console.log(`Скидка после удаления: ${order.hasDiscount()}`);
console.log(
  `Сумма скидки после удаления: ${order.getDiscountAmount().toString()}`,
);
console.log(
  `Есть товар BOOK-2 после удаления: ${order.hasProduct(algorithms.getSku())}`,
);

try {
  order.addProduct(cleanCode, 4);
} catch (error) {
  console.log((error as Error).message);
}

try {
  order.addProduct(patterns, 0);
} catch (error) {
  console.log((error as Error).message);
}

try {
  order.removeProduct("UNKNOWN", 1);
} catch (error) {
  console.log((error as Error).message);
}

const anotherOrder = new Order("ORDER-2", "CUSTOMER-1");
for (let i = 1; i <= 10; i++) {
  anotherOrder.addProduct(
    new Product(`SKU-${i}`, `Книга ${i}`, new Money(100)),
    1,
  );
}

try {
  anotherOrder.addProduct(new Product("SKU-11", "Книга 11", new Money(100)), 1);
} catch (error) {
  console.log((error as Error).message);
}

console.log("\nПроверка Money:");
const unitPrice = cleanCode.getPrice();

console.log(`getAmount(): ${unitPrice.getAmount()}`);
console.log(`getCurrency(): ${unitPrice.getCurrency()}`);
console.log(`equals(2500 RUB): ${unitPrice.equals(new Money(2500))}`);
console.log(`equals(3000 RUB): ${unitPrice.equals(new Money(3000))}`);
console.log(`equals(2500 USD): ${unitPrice.equals(new Money(2500, "USD"))}`);
