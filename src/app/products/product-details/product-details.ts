import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../product-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetailsComponent implements OnInit {
  product: any;
  selectedImage: string = '';

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const productId = params.get('id');
      if (productId) {
        this.productService.getProductById(Number(productId)).subscribe((data: any) => {
          this.product = data;
          if (this.product.images && this.product.images.length > 0) {
            this.selectedImage = this.product.images[0];
          }
        });
      }
    });
  }

  selectImage(image: string): void {
    this.selectedImage = image;
  }
}
