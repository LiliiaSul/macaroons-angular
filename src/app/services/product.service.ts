import { Injectable } from '@angular/core';
import {ProductType} from "../types/product.type";

@Injectable()
export class ProductService {

  constructor() { }

  getProducts(): ProductType[] {
    return [
      {
        image: 'image1.png',
        title: 'Макарун с малиной',
        piece: '1 шт.',
        price: '1,70'
      },
      {
        image: 'image2.png',
        title: 'Макарун с манго',
        piece: '1 шт.',
        price: '1,70'
      },
      {
        image: 'image3.png',
        title: 'Пирог с ванилью',
        piece: '1 шт.',
        price: '1,70'
      },
      {
        image: 'image4.png',
        title: 'Пирог с фисташками',
        piece: '1 шт.',
        price: '1,70'
      }
    ];
  }
}
