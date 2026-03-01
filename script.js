//1-Decorator Pattern
class Teacher {
  constructor(name) {
    this.name = name;
  }
}

// Decorator
function addDetails(teacher, salary, nationality, street) {
  teacher.salary = salary;
  teacher.nationality = nationality;
  teacher.street = street;
  return teacher;
}

//test
let t1 = new Teacher("Ryhab");
let decoratedTeacher = addDetails(t1, 5000, "Egyptian", "Main Street");

console.log(decoratedTeacher);

console.log("--------------------------------------------")


//2-Proxy Pattern
class CountryService {
  getCountries() {
    console.log("Fetching countries from API...");
    return ["Egypt", "USA", "Germany"];
  }
}

class CountryProxy {
  constructor() {
    this.cache = null;
    this.service = new CountryService();
  }

  getCountries() {
    if (this.cache) {
      console.log("Returning cached countries...");
      return this.cache;
    }
    this.cache = this.service.getCountries();
    return this.cache;
  }
}

// test
const proxy = new CountryProxy();
console.log(proxy.getCountries());
console.log(proxy.getCountries());

console.log("--------------------------------------------")


//3-Bridge Pattern
// Common interface
class Device {
  increaseVolume() {}
  decreaseVolume() {}
  mute() {}
}

// TV supports all three methods
class TV extends Device {
  increaseVolume() { console.log("TV volume increased"); }
  decreaseVolume() { console.log("TV volume decreased"); }
  mute() { console.log("TV muted"); }
}

// Speaker supports only increase and decrease
class Speaker extends Device {
  increaseVolume() { console.log("Speaker volume increased"); }
  decreaseVolume() { console.log("Speaker volume decreased"); }
}

// Bridge functions
function controlIncrease(device) { device.increaseVolume(); }
function controlDecrease(device) { device.decreaseVolume(); }
function controlMute(device) {
  if (device.mute) device.mute();
  else console.log("Mute not supported");
}

// test
const tv = new TV();
const speaker = new Speaker();

controlIncrease(tv);
controlMute(tv);

controlIncrease(speaker);
controlMute(speaker);

console.log("--------------------------------------------")


//4-Composite Pattern
class Book {
  constructor(title, pages) {
    this.title = title;
    this.pages = pages;
  }

  show() {
    console.log(`Book: ${this.title}, Pages: ${this.pages}`);
  }
}

class Box {
  constructor(name) {
    this.name = name;
    this.items = [];
  }

  add(item) {
    this.items.push(item);
  }

  show() {
    console.log(`Box: ${this.name}`);
    this.items.forEach(item => item.show());
  }
}

// test
const book1 = new Book("Math", 200);
const book2 = new Book("Science", 150);

const box1 = new Box("Box1");
box1.add(book1);
box1.add(book2);

const bigBox = new Box("BigBox");
bigBox.add(box1);

bigBox.show();

console.log("--------------------------------------------")

//5-Facade Pattern
// Managers
class ProductManager {
  getProducts() { return ["Laptop", "Phone", "Tablet"]; }
}

class PaymentManager {
  processPayment(amount) { console.log(`Payment of $${amount} processed`); }
}

class ShippingManager {
  shipProduct(product) { console.log(`${product} shipped`); }
}

// Facade
class OnlineStoreFacade {
  constructor() {
    this.productManager = new ProductManager();
    this.paymentManager = new PaymentManager();
    this.shippingManager = new ShippingManager();
  }

  buyProduct(product, amount) {
    const products = this.productManager.getProducts();
    if (products.includes(product)) {
      this.paymentManager.processPayment(amount);
      this.shippingManager.shipProduct(product);
    } else {
      console.log("Product not available");
    }
  }
}

// test
const store = new OnlineStoreFacade();
store.buyProduct("Laptop", 1000);

console.log("--------------------------------------------")


//6
// Define states as constants
const STATE_IN_PROGRESS = "IN_PROGRESS";
const STATE_READY_FOR_REVIEW = "READY_FOR_REVIEW";
const STATE_DONE = "DONE";

// Task class with state behavior
class Task {
  constructor(title) {
    this.title = title;
    this.state = STATE_IN_PROGRESS;
  }

  // Change state
  setState(newState) {
    this.state = newState;
  }

  // Behavior based on state
  performAction() {
    switch (this.state) {
      case STATE_IN_PROGRESS:
        console.log(`${this.title} is currently being worked on.`);
        break;
      case STATE_READY_FOR_REVIEW:
        console.log(`${this.title} is ready for review.`);
        break;
      case STATE_DONE:
        console.log(`${this.title} is completed.`);
        break;
      default:
        console.log(`${this.title} has an unknown state.`);
    }
  }
}

// test
const task1 = new Task("Write report");
task1.performAction();

task1.setState(STATE_READY_FOR_REVIEW);
task1.performAction();

task1.setState(STATE_DONE);
task1.performAction();