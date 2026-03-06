import { afterNextRender, AfterViewInit, Component, Input, OnInit } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CommonModule, formatDate, Location } from '@angular/common';
import { ProductServices } from '../../services/product-service';
import { Product } from '../../interfaces/product.interface';
import { DataService } from '../../services/data.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-product',
  imports: [
    CommonModule,
    MatDividerModule,
    MatInputModule,
    MatButtonModule,
    FormsModule,
    ReactiveFormsModule,
  ],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class AddModifyProduct implements OnInit {
  productForm!: FormGroup;
  product!: Product;
  today = new Date();
  oneYearLater = new Date();

  get productData() {
    return this.dataService.productData;
  }

  get modeData() {
    return this.dataService.modeData;
  }

  constructor(
    private fb: FormBuilder,
    private productService: ProductServices,
    private dataService: DataService,
    private snackBar: MatSnackBar,
    private location: Location,
  ) {}

  ngOnInit() {
    this.oneYearLater.setFullYear(this.today.getFullYear() + 1);
    if (this.productData.length > 0 && this.modeData[0] === 'modify') {
      this.product = this.productData[0];
    }
    this.buildForm();
  }

  buildForm() {
    this.productForm = this.fb.group({
      id: [
        this.product?.id || '',
        [Validators.required, Validators.minLength(3), Validators.maxLength(10)],
      ],
      name: [
        this.product?.name || '',
        [Validators.required, Validators.minLength(5), Validators.maxLength(100)],
      ],
      description: [
        this.product?.description || '',
        [Validators.required, Validators.minLength(10), Validators.maxLength(200)],
      ],
      logo: [this.product?.logo || '', Validators.required],
      date_release: [
        this.product?.date_release || formatDate(this.today, 'yyyy-MM-dd', 'en'),
        Validators.required,
      ],
      date_revision: [
        {
          value: this.product?.date_revision || formatDate(this.oneYearLater, 'yyyy-MM-dd', 'en'),
          disabled: true,
        },
        Validators.required,
      ],
    });
    if (this.modeData[0] === 'modify') {
      this.id.disable();
    }
  }

  resetForm() {
    this.productForm.reset();
  }

  saveProduct() {
    const productToSave = {
      id: this.id.value || '',
      name: this.name.value || '',
      description: this.description.value || '',
      logo: this.logo.value || '',
      date_release: this.date_release.value || '',
      date_revision: this.date_revision.value || '',
    };
    if (this.modeData[0] === 'add') {
      this.productService.addProduct(productToSave).subscribe({
        next: (response) => {
          this.snackBar.open(response.message, 'Close', {
            duration: 3000,
            horizontalPosition: 'center',
            verticalPosition: 'bottom',
          });
          this.location.back();
        },
        error: (error) => {
          if (error && error.error) {
            this.snackBar.open(error.error.message, 'Close', {
              duration: 3000,
              horizontalPosition: 'center',
              verticalPosition: 'bottom',
            });
          }
        },
      });
    } else if (this.modeData[0] === 'modify') {
      this.productService.modifyProduct(productToSave).subscribe({
        next: (response) => {
          this.snackBar.open(response.message, 'Close', {
            duration: 3000,
            horizontalPosition: 'center',
            verticalPosition: 'bottom',
          });
          this.location.back();
        },
        error: (error) => {
          if (error && error.error) {
            this.snackBar.open(error.error.message, 'Close', {
              duration: 3000,
              horizontalPosition: 'center',
              verticalPosition: 'bottom',
            });
          }
        },
      });
    }
  }

  onDateReleaseChange($event: Event) {
    this.oneYearLater = new Date(this.date_release.value + 'T00:00:00');
    this.oneYearLater.setFullYear(this.oneYearLater.getFullYear() + 1);
    this.date_revision.setValue(formatDate(this.oneYearLater, 'yyyy-MM-dd', 'en'));
  }

  get id() {
    return this.productForm.controls['id'];
  }

  get name() {
    return this.productForm.controls['name'];
  }

  get description() {
    return this.productForm.controls['description'];
  }

  get logo() {
    return this.productForm.controls['logo'];
  }

  get date_release() {
    return this.productForm.controls['date_release'];
  }

  get date_revision() {
    return this.productForm.controls['date_revision'];
  }
}
