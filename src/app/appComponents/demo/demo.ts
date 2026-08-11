import { Component } from '@angular/core';

@Component({
  selector: 'app-demo',
  imports: [],
  templateUrl: './demo.html',
  styleUrl: './demo.css',
})
export class Demo {
  validUser: boolean = false;

  products: any = [
    {id:1, name:'Mobile', price:5000},
    {id:2, name:'TV', price:50000},
    {id:3, name:'Laptop', price:25000},
  ]

  numb: string = "twos";
}
