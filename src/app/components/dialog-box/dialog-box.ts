import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-dialog-box',
  imports: [MatButtonModule, MatIconModule, MatDialogModule],
  templateUrl: './dialog-box.html',
  styleUrl: './dialog-box.css',
})
export class DialogBox {
  constructor(public dialogRef: MatDialogRef<DialogBox>) {}

  closeDialog() {
    this.dialogRef.close();
  }

  confirmDeleteProduct() {
    const resultData = { delete: true };
    this.dialogRef.close(resultData);
  }
}
