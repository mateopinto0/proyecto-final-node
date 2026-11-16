export class Producto {
  constructor({ id = null, name, price}) {
    this.id = id;
    this.name = name;
    this.price = Number(price);
  }

  toFirestore() {
    return {
      name: this.name,
      price: this.price
    };
  }
}