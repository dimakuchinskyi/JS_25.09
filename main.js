class CoffeeModule {
  static instance;
  constructor() {
    if (CoffeeModule.instance) return CoffeeModule.instance;
    this.orders = [];
    CoffeeModule.instance = this;
  }
  addOrder(order) { this.orders.push(order); return order; }
  getOrders() { return this.orders; }
  clearOrders() { this.orders = []; }
}

const logDecorator = (fn) => (...args) => {
  console.log(`Виклик ${fn.name}(${JSON.stringify(args)})`);
  const result = fn(...args);
  console.log(`Результат: ${JSON.stringify(result)}`);
  return result;
};

class OldPrinter {
  printOld(text) { console.log(`[OLD]: ${text}`); }
}
class PrinterAdapter {
  constructor(printer) { this.printer = printer; }
  print(text) { this.printer.printOld(text); }
}

class CoffeeFactory {
  static createCoffee(type, size) {
    const coffee = { type, size };
    coffeeModule.addOrder(coffee);
    return coffee;
  }
}

const withMilk = (coffee) => ({ ...coffee, type: coffee.type + " + milk" });
const withSugar = (coffee) => ({ ...coffee, type: coffee.type + " + sugar" });

const coffeeModule = new CoffeeModule();
coffeeModule.addOrder = logDecorator(coffeeModule.addOrder.bind(coffeeModule));
const printer = new PrinterAdapter(new OldPrinter());

console.log("КАВОВА ФАБРИКА\n");

const espresso = CoffeeFactory.createCoffee('espresso', 'small');
const latte = withMilk(withSugar(CoffeeFactory.createCoffee('latte', 'large')));

console.log("\nВсі замовлення:", coffeeModule.getOrders());
console.log("\nДрук замовлень:");
coffeeModule.getOrders().forEach((order, i) =>
  printer.print(`${i+1}. ${order.type} (${order.size})`)
);