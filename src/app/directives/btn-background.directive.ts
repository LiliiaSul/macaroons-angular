import {Directive, ElementRef, HostListener, OnInit} from '@angular/core';

@Directive({
  selector: '[btnBackground]'
})
export class BtnBackgroundDirective implements OnInit{

  constructor(private el: ElementRef) {
  }

  @HostListener('mouseenter')
  onMouseEnter() {
    this.el.nativeElement.style.boxShadow = '0px 5px 9px 1px rgba(130, 19, 40, 0.5)';
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    this.el.nativeElement.style.boxShadow = 'none';
  }

  ngOnInit(): void {
    this.el.nativeElement.style.backgroundImage = 'linear-gradient(90deg, rgb(113, 8, 30) 0%, rgb(215, 72, 92) 100%)';
  }
}
