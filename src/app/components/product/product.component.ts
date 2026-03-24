import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {ProductType} from "../../types/product.type";

@Component({
  selector: 'product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {
  @Input() product: ProductType;
  @Output() addToCartEvent: EventEmitter<ProductType> = new EventEmitter<ProductType>();

  constructor() {
    this.product = {
      image: '',
      title: '',
      piece: '',
      price: 0
    }
  }

  ngOnInit(): void {
  }

  addProductToCart(): void { //добавляем продукт в корзину
    this.addToCartEvent.emit(this.product); //вызываем событие и передаем продукт
  }

}
