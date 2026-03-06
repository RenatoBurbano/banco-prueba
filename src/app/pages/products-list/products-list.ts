import { AfterViewInit, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { ProductServices } from '../../services/product-service';
import { Product } from '../../interfaces/product.interface';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import { MatFormFieldControl, MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule, MatIconButton } from '@angular/material/button';
import { Router, NavigationExtras } from '@angular/router';
import { DataService } from '../../services/data.service';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { DialogBox } from '../../components/dialog-box/dialog-box';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-products-list',
  imports: [
    FormsModule,
    MatTableModule,
    ReactiveFormsModule,
    MatInputModule,
    MatPaginatorModule,
    MatSelectModule,
    MatFormFieldModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    DialogBox,
  ],
  templateUrl: './products-list.html',
  styleUrl: './products-list.css',
})
export class ProductsList implements OnInit, AfterViewInit {
  pageSizeList = [
    { value: 5, viewValue: '5' },
    { value: 10, viewValue: '10' },
    { value: 20, viewValue: '20' },
  ];
  pageSizeControl = new FormControl(5);
  displayedColumns: string[] = [
    'logo',
    'name',
    'description',
    'date_release',
    'date_revision',
    'actions',
  ];
  totalRecords = 0;
  pageSize = 5;
  searchControl: FormControl = new FormControl('');
  wholeProducts: Product[] = [];
  productsList: Product[] = [];

  constructor(
    private productService: ProductServices,
    private cdr: ChangeDetectorRef,
    private router: Router,
    private dataService: DataService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
  ) {}

  ngOnInit(): void {
    this.searchControl.valueChanges
      .pipe(debounceTime(500), distinctUntilChanged())
      .subscribe((searchValue) => {
        this.productsList = this.wholeProducts.filter((item) =>
          item.name.toLocaleLowerCase().includes(searchValue.toLocaleLowerCase()),
        );
        this.pageSize = this.productsList.length;
        this.cdr.detectChanges();
      });
  }

  ngAfterViewInit() {
    this.getProducts();
  }

  getProducts() {
    this.productService.getProducts().subscribe({
      next: (response) => {
        this.totalRecords = response?.data.length ? response?.data.length : 0;
        this.wholeProducts = response.data;
        this.productsList = response.data.slice(0, this.pageSize);
        this.cdr.detectChanges();
      },
    });
  }

  pageSizeChangeEvent(event: MatSelectChange) {
    this.pageSize = event.value;
    this.productsList = this.wholeProducts.slice(0, event.value);
  }

  addProduct() {
    this.dataService.setMode('add');
    this.router.navigate(['/product']);
  }

  modifyProduct(productSelected: Product) {
    this.dataService.setProductData(productSelected);
    this.dataService.setMode('modify');
    this.router.navigateByUrl('/product');
  }

  deleteProduct(productSelected: Product) {
    const dialogConfig = new MatDialogConfig();

    dialogConfig.data = {
      name: productSelected.name,
    };
    const dialogRef = this.dialog.open(DialogBox, dialogConfig);

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.productService.deleteProduct(productSelected.id).subscribe({
          next: (response) => {
            this.getProducts();
            this.snackBar.open(response.message, 'Close', {
              duration: 3000,
              horizontalPosition: 'center',
              verticalPosition: 'bottom',
            });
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
    });
  }
}
