import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  count: number = 0; //количество товаров в корзине
  productSum: number = 0; // общая стоимость товаров в корзине

  constructor() { }
}
