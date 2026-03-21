import {Component, OnInit} from '@angular/core';
import {ProductType} from "./types/product.type";
import {FormValuesType} from "./types/formValues.type";
import {AdvantagesType} from "./types/advantages.type";
import {ProductService} from "./services/product.service";
import {CartService} from "./services/cart.service";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  providers: [ProductService]
})
export class AppComponent implements OnInit{
  constructor(private productService: ProductService, public cartService: CartService) {
  }

  public advantages: AdvantagesType[] = [
    {
      number: '',
      title: 'Лучшие продукты',
      description: 'Мы честно готовим макаруны только из натуральных и качественных продуктов. Мы не используем консерванты,ароматизаторы и красители.'
    },
    {
      number: '',
      title: 'Много вкусов',
      description: 'Наша задача – предоставить вам широкое разнообразие вкусов. Вы удивитесь, но у нас более 70 вкусов пироженок.'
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

  public products: ProductType[] = [];

  ngOnInit() {
    this.products = this.productService.getProducts();
  }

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
    this.cartService.count++;
    this.cartService.productSum += product.price;
    alert(`${product.title.toUpperCase()} добавлен в корзину!`);
  }
}
