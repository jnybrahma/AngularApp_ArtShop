import { Component, OnInit } from '@angular/core';
import { ProductService } from '../product-service';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-list',
  standalone: false,
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {

  products: Product[] =[];


  // dependency injection
  constructor(private productService: ProductService){

  }

  ngOnInit(): void {
    this.productService.getProducts().subscribe(data =>{
       this.products = data;
    })
  }



}
