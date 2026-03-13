import { Component } from '@angular/core';
import {ProductType} from "./types/product.type";
import {FormValuesType} from "./types/formValues.type";
import {AdvantagesType} from "./types/advantages.type";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  public advantages: AdvantagesType[] = [
    {
      number: '',
      title: 'Лучшие продукты',
      description: ' Мы честно готовим макаруны только из натуральных и качественных продуктов. Мы не используем консерванты,ароматизаторы и красители.'
    },
    {
      number: '',
      title: 'Много вкусов',
      description: 'Наша задача – предоставить вам широкое разнобразие вкусов. Вы удивитесь, но у нас более 70 вкусов пироженок.'
    },
    {
      number: '',
      title: 'Бисквитное тесто',
      description: 'Все пирожные готовятся на бисквитном тесте с качественным сливочным маслом 82,5%. В составе нет маргарина и дрожжей!'
    },
    {
      number: '',
      title: 'Честный продукт',
      description: 'Вкус, качество и безопасность наших пирогов подтверждена декларацией о соответствии, которую мы получили 22.06.2016 г.'
    }
  ];

  public products: ProductType[] = [
    {
      image: 'image1.png',
      title: 'Макарун с малиной',
      piece: '1 шт.',
      price: '1,70 руб.'
    },
    {
      image: 'image2.png',
      title: 'Макарун с манго',
      piece: '1 шт.',
      price: '1,70 руб.'
    },
    {
      image: 'image3.png',
      title: 'Пирог с ванилью',
      piece: '1 шт.',
      price: '1,70 руб.'
    },
    {
      image: 'image4.png',
      title: 'Пирог с фисташками',
      piece: '1 шт.',
      price: '1,70 руб.'
    }
  ];

  public showPresent: boolean = true;
  public phone: string = '+375 (29) 368-98-68';
  public instagramLink: string = 'https://www.instagram.com/';

  public formValues: FormValuesType = {
    productTitle: '',
    name: '',
    phone: ''
  };

  public scrollTo(target: HTMLElement): void {
    target.scrollIntoView({behavior: 'smooth'});
  }

  public addToCart(product: ProductType, target: HTMLElement): void {
    this.scrollTo(target);
    this.formValues.productTitle = product.title.toUpperCase();
  }
}
