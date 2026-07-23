import {   
  Component,
  Inject, 
  inject,
  signal
} from '@angular/core';
import { ErrorSnackBarContent } from '../components/snackbar/error-snackbar.content';
import {MatSnackBar} from '@angular/material/snack-bar';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {FormsModule, FormControl, ReactiveFormsModule, Validators} from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import { Categoria } from '../models/categoria.models';
import { merge } from 'rxjs';

@Component({
  selector: 'categoria-dialog-component',
  templateUrl: 'categoria-dialog.component.html',
  styleUrl: 'categoria-dialog.component.scss',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatButtonModule,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
    MatIconModule,
    ReactiveFormsModule,
  ],
})
export class CategoriaDialogComponent {
  readonly categoriaFormControl = new FormControl(this.data.nombreCategoria, [
    Validators.required,
    Validators.minLength(3),
    Validators.maxLength(250),
    Validators.pattern(/^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑüÜ]+(?:[ \/-_][a-zA-Z0-9áéíóúÁÉÍÓÚñÑüÜ]+)*$/),
  ]);
  readonly prefijoFormControl = new FormControl(this.data.codigoPrefijo, [
    Validators.required,
    Validators.minLength(1),
    Validators.maxLength(5),
    Validators.pattern(/^[a-zA-Z]+$/),
  ]);
  categoriaErrorMessage = signal<string | null>(null);
  prefijoErrorMessage = signal<string | null>(null);
  private _snackBar = inject(MatSnackBar);

  constructor(
    public dialogRef: MatDialogRef<CategoriaDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Categoria
  ) {
    merge(
      this.categoriaFormControl.valueChanges,
      this.prefijoFormControl.valueChanges
    )
    .pipe(takeUntilDestroyed())
    .subscribe(() => () => {this.updateCategoriaErrorMessage(); this.updatePrefijoErrorMessage(); });
  }

  updateCategoriaErrorMessage(): void {
    if (this.categoriaFormControl.hasError('required')) {
      this.categoriaErrorMessage.set('El nombre de la categoría es obligatorio.');
    } else if (this.categoriaFormControl.hasError('minlength')) {
      this.categoriaErrorMessage.set('El nombre de la categoría debe tener al menos 3 caracteres.');
    } else if (this.categoriaFormControl.hasError('maxlength')) {
      this.categoriaErrorMessage.set('El nombre de la categoría no debe exceder los 250 caracteres.');
    } else if (this.categoriaFormControl.hasError('pattern')) {
      this.categoriaErrorMessage.set('El nombre de la categoría contiene caracteres no permitidos.');
    } else {
      this.categoriaErrorMessage.set(null);
    }
  }

  updatePrefijoErrorMessage(): void {
    if (this.prefijoFormControl.hasError('required')) {
      this.prefijoErrorMessage.set('El código del prefijo es obligatorio.');
    } else if (this.prefijoFormControl.hasError('minlength')) {
      this.prefijoErrorMessage.set('El código del prefijo debe tener al menos 1 caracter.');
    } else if (this.prefijoFormControl.hasError('maxlength')) {
      this.prefijoErrorMessage.set('El código del prefijo no debe exceder los 5 caracteres.');
    } else if (this.prefijoFormControl.hasError('pattern')) {
      this.prefijoErrorMessage.set('El código del prefijo contiene caracteres no permitidos.');
    } else {
      this.prefijoErrorMessage.set(null);
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSave(): void {
    if (this.categoriaFormControl.invalid || this.prefijoFormControl.invalid) {
      this.categoriaFormControl.markAsTouched();
      this.updateCategoriaErrorMessage();
      this.prefijoFormControl.markAsTouched();
      this.updatePrefijoErrorMessage();
      this._snackBar.openFromComponent(ErrorSnackBarContent, {
        horizontalPosition: 'center',
        verticalPosition: 'top',
        duration: 3000,        
        data: { messageLabel: 'Por favor, corrige los errores antes de guardar.' },
        panelClass: ['error-snackbar']
      });

      return;
    }

    console.log('Editar categoría:', this.data.nombreCategoria, 'Prefijo:', this.data.codigoPrefijo);
    this.dialogRef.close({
      idCategoria: this.data.idCategoria, 
      nombreCategoria: this.categoriaFormControl.value, 
      codigoPrefijo: this.prefijoFormControl.value 
    });
  }
}