import {Component, Inject, inject} from '@angular/core';
import { MAT_SNACK_BAR_DATA } from '@angular/material/snack-bar';
import {
  MatSnackBarAction,
  MatSnackBarActions,
  MatSnackBarLabel,
  MatSnackBarRef,
} from '@angular/material/snack-bar';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'success-snackbar-content',
  templateUrl: 'success-snackbar.content.html',
  styleUrl: 'success-snackbar.content.scss',
  imports: [MatButtonModule, MatSnackBarLabel, MatSnackBarActions, MatSnackBarAction, MatIconModule],
})
export class SuccessSnackBarContent {
  snackBarRef = inject(MatSnackBarRef);
  messageLabel: String | null = null;

  constructor(@Inject(MAT_SNACK_BAR_DATA) public data: { messageLabel: string }) {
    this.messageLabel = data.messageLabel;}
}