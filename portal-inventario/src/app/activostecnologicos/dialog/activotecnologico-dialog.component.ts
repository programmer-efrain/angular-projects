import {   
  Component, Inject, 
  inject, OnInit,
  signal
} from '@angular/core';
import { ErrorSnackBarContent } from '../../components/snackbar/error-snackbar.content';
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
import {MatDatepickerModule} from '@angular/material/datepicker';
import {provideNativeDateAdapter} from '@angular/material/core';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatSelectModule, MatSelectChange} from '@angular/material/select';
import { ActivoTecnologico } from '../../models/activotecnologico.models';
import { merge } from 'rxjs';
import { Categoria } from '../../models/categoria.models';
import { CategoriaService } from '../../services/categoria.service';


@Component({
  selector: 'activotecnologico-dialog-component',
  templateUrl: 'activotecnologico-dialog.component.html',
  styleUrl: 'activotecnologico-dialog.component.scss',
  providers: [provideNativeDateAdapter()],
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
    MatSelectModule,
    MatDatepickerModule,
  ],
})
export class ActivoTecnologicoDialogComponent implements OnInit {
  readonly folioFormControl = new FormControl(this.data.folioInventario, [
    Validators.required,
    Validators.minLength(3),
    Validators.maxLength(250),
    Validators.pattern(/^[a-zA-Z0-9]+(?:[ \/-_-\-][a-zA-Z0-9]+)*$/),
  ]);
  readonly serieFormControl = new FormControl(this.data.numeroSerie, [
    Validators.required,
    Validators.minLength(5),
    Validators.maxLength(50),
    Validators.pattern(/^[a-zA-Z0-9]+$/),
  ]);
  readonly modeloFormControl = new FormControl(this.data.marcaModelo, [
    Validators.required,
    Validators.minLength(1),
    Validators.maxLength(250),
    Validators.pattern(/^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑüÜ]+(?:[ \/-_-\-][a-zA-Z0-9áéíóúÁÉÍÓÚñÑüÜ]+)*$/),
  ]);
  readonly estadoFormControl = new FormControl(this.data.estado, [
    Validators.required,
    Validators.minLength(1),
    Validators.maxLength(50),
  ]);
  readonly costoFormControl = new FormControl(this.data.costoAdquisicion, [
    Validators.required,
    Validators.minLength(1),
    Validators.maxLength(5),
    Validators.pattern(/^[0-9]+$/),
  ]);
  readonly fechaFormControl = new FormControl(this.data.fechaIngreso, [
    Validators.required,
  ]);
  // this.data?.categoria
  readonly categoriaFormControl = new FormControl<Categoria | null>(null, [
    Validators.required,
  ]);

  folioErrorMessage = signal<string | null>(null);
  serieErrorMessage = signal<string | null>(null);
  modeloErrorMessage = signal<string | null>(null);
  estadoErrorMessage = signal<string | null>(null);
  costoErrorMessage = signal<string | null>(null);
  fechaErrorMessage = signal<string | null>(null);
  categoriaErrorMessage = signal<string | null>(null);

  categoriasData: Categoria[] = [];

  private _snackBar = inject(MatSnackBar);

  constructor(
    public dialogRef: MatDialogRef<ActivoTecnologicoDialogComponent>,
    private categoriaService: CategoriaService,
    @Inject(MAT_DIALOG_DATA) public data: ActivoTecnologico
  ) {
    merge(
      this.folioFormControl.valueChanges,
      this.serieFormControl.valueChanges,
      this.modeloFormControl.valueChanges,
      this.estadoFormControl.valueChanges,
      this.costoFormControl.valueChanges,
      this.fechaFormControl.valueChanges,
      this.categoriaFormControl.valueChanges,
    )
    .pipe(takeUntilDestroyed())
    .subscribe(() => () => {
      this.updateFolioErrorMessage(); 
      this.updateSerieErrorMessage();
      this.updateModeloErrorMessage();
      this.updateEstadoErrorMessage();
      this.updateCostoErrorMessage();
      this.updateFechaErrorMessage();
      this.updateCategoriaErrorMessage();
    });
  }

  ngOnInit(): void {
    this.loadCategorias();
  }

  loadCategorias(): void {
    this.categoriaService.getCategoria(0, 1000)
        .subscribe((categoria) => {
          this.categoriasData = categoria.content;
        });
  }


  updateFolioErrorMessage(): void {
    if (this.folioFormControl.hasError('required')) {
      this.folioErrorMessage.set('El folio es obligatorio.');
    } else if (this.folioFormControl.hasError('minlength')) {
      this.folioErrorMessage.set('El folio debe tener al menos 3 caracteres.');
    } else if (this.folioFormControl.hasError('maxlength')) {
      this.folioErrorMessage.set('El folio no debe exceder los 250 caracteres.');
    } else if (this.folioFormControl.hasError('pattern')) {
      this.folioErrorMessage.set('El folio contiene caracteres no permitidos.');
    } else {
      this.folioErrorMessage.set(null);
    }
  }

  updateSerieErrorMessage(): void {
    if (this.serieFormControl.hasError('required')) {
      this.serieErrorMessage.set('El número de serie es obligatorio.');
    } else if (this.serieFormControl.hasError('minlength')) {
      this.serieErrorMessage.set('El número de serie debe tener al menos 1 caracter.');
    } else if (this.serieFormControl.hasError('maxlength')) {
      this.serieErrorMessage.set('El número de serie no debe exceder los 5 caracteres.');
    } else if (this.serieFormControl.hasError('pattern')) {
      this.serieErrorMessage.set('El número de serie contiene caracteres no permitidos.');
    } else {
      this.serieErrorMessage.set(null);
    }
  }

  updateModeloErrorMessage(): void {
    if (this.modeloFormControl.hasError('required')) {
      this.modeloErrorMessage.set('La marca/modelo es obligatorio.');
    } else if (this.modeloFormControl.hasError('minlength')) {
      this.modeloErrorMessage.set('La marca/modelo debe tener al menos 1 caracter.');
    } else if (this.modeloFormControl.hasError('maxlength')) {
      this.modeloErrorMessage.set('La marca/modelo no debe exceder los 5 caracteres.');
    } else if (this.modeloFormControl.hasError('pattern')) {
      this.modeloErrorMessage.set('La marca/modelo contiene caracteres no permitidos.');
    } else {
      this.modeloErrorMessage.set(null);
    }
  }

  updateEstadoErrorMessage(): void {
    if (this.estadoFormControl.hasError('required')) {
      this.estadoErrorMessage.set('El estado es obligatorio.');
    } else if (this.estadoFormControl.hasError('minlength')) {
      this.estadoErrorMessage.set('El estado debe tener al menos 1 caracter.');
    } else if (this.estadoFormControl.hasError('maxlength')) {
      this.estadoErrorMessage.set('El estado no debe exceder los 5 caracteres.');
    } else if (this.estadoFormControl.hasError('pattern')) {
      this.estadoErrorMessage.set('El estado contiene caracteres no permitidos.');
    } else {
      this.estadoErrorMessage.set(null);
    }
  }

  updateCostoErrorMessage(): void {
    if (this.costoFormControl.hasError('required')) {
      this.costoErrorMessage.set('El costo de adquisición es obligatorio.');
    } else if (this.costoFormControl.hasError('minlength')) {
      this.costoErrorMessage.set('El costo de adquisición debe tener al menos 1 caracter.');
    } else if (this.costoFormControl.hasError('maxlength')) {
      this.costoErrorMessage.set('El costo de adquisición no debe exceder los 5 caracteres.');
    } else if (this.costoFormControl.hasError('pattern')) {
      this.costoErrorMessage.set('El costo de adquisición contiene caracteres no permitidos.');
    } else {
      this.costoErrorMessage.set(null);
    }
  }

  updateFechaErrorMessage(): void {
    if (this.fechaFormControl.hasError('required')) {
      this.fechaErrorMessage.set('La fecha de ingreso es obligatorio.');
    } else if (this.fechaFormControl.hasError('minlength')) {
      this.fechaErrorMessage.set('La fecha de ingreso debe tener al menos 1 caracter.');
    } else if (this.fechaFormControl.hasError('maxlength')) {
      this.fechaErrorMessage.set('La fecha de ingreso no debe exceder los 5 caracteres.');
    } else if (this.fechaFormControl.hasError('pattern')) {
      this.fechaErrorMessage.set('La fecha de ingreso contiene caracteres no permitidos.');
    } else {
      this.fechaErrorMessage.set(null);
    }
  }

  updateCategoriaErrorMessage(): void {
    if (this.categoriaFormControl.hasError('required')) {
      this.categoriaErrorMessage.set('La categoría es obligatorio.');
    } else if (this.categoriaFormControl.hasError('minlength')) {
      this.categoriaErrorMessage.set('La categoría debe tener al menos 1 caracter.');
    } else if (this.categoriaFormControl.hasError('maxlength')) {
      this.categoriaErrorMessage.set('La categoría no debe exceder los 5 caracteres.');
    } else if (this.categoriaFormControl.hasError('pattern')) {
      this.categoriaErrorMessage.set('La categoría contiene caracteres no permitidos.');
    } else {
      this.categoriaErrorMessage.set(null);
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSave(): void {
    if (this.folioFormControl.invalid || this.serieFormControl.invalid
      || this.modeloFormControl.invalid || this.estadoFormControl.invalid
      || this.costoFormControl.invalid || this.fechaFormControl.invalid
      || this.categoriaFormControl.invalid
    ) {
      this.folioFormControl.markAsTouched();
      this.updateFolioErrorMessage();
      this.serieFormControl.markAsTouched();
      this.updateSerieErrorMessage();
      this.modeloFormControl.markAsTouched();
      this.updateModeloErrorMessage();
      this.estadoFormControl.markAsTouched();
      this.updateEstadoErrorMessage();
      this.costoFormControl.markAsTouched();
      this.updateCostoErrorMessage();
      this.fechaFormControl.markAsTouched();
      this.updateFechaErrorMessage();
      this.categoriaFormControl.markAsTouched();
      this.updateCategoriaErrorMessage();

      this._snackBar.openFromComponent(ErrorSnackBarContent, {
        horizontalPosition: 'center',
        verticalPosition: 'top',
        duration: 3000,        
        data: { messageLabel: 'Por favor, corrige los errores antes de guardar.' },
        panelClass: ['error-snackbar']
      });

      return;
    }

    console.log('Editar activo tecnológico Folio:', this.data.numeroSerie, ' Serie:', this.data.numeroSerie);
    this.dialogRef.close({
      idActivoTecnico: this.data.idActivoTecnico,
      folioInventario: this.folioFormControl.value,
      numeroSerie: this.serieFormControl.value,
      marcaModelo: this.modeloFormControl.value,
      estado: this.estadoFormControl.value,
      costoAdquisicion: this.costoFormControl.value,
      fechaIngreso: this.fechaFormControl.value,
      categoria: {
        idCategoria: this.categoriaFormControl.value?.idCategoria,
        nombreCategoria: this.categoriaFormControl.value?.nombreCategoria,
        codigoPrefijo: this.categoriaFormControl.value?.codigoPrefijo,
      },
    });
  }

  compararCategorias(c1: Categoria, c2: Categoria): boolean {
    return c1 && c2 ? c1.idCategoria === c2.idCategoria : c1 === c2;
  }
}