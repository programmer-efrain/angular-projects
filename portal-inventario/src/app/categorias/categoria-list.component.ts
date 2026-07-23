import {   
  AfterViewInit,
  Component,
  OnInit,
  ViewChild,
  inject
} from '@angular/core';
import {MatSnackBar} from '@angular/material/snack-bar';
import {SuccessSnackBarContent} from '../components/snackbar/success-snackbar.content';
import { ErrorSnackBarContent } from '../components/snackbar/error-snackbar.content';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import {Grid, GridRow, GridCell, GridCellWidget} from '@angular/aria/grid';
import {FormControl, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatInputModule} from '@angular/material/input';
import {MatSelectModule, MatSelectChange} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {Sort, MatSortModule} from '@angular/material/sort';
import { CategoriaService } from '../services/categoria.service';
import { Categoria } from '../models/categoria.models';
import { ConfirmDialogComponent } from '../components/dialogs/confirm-dialog.component'
import {
  MatDialog,
} from '@angular/material/dialog';
import { CategoriaDialogComponent } from './categoria-dialog.component';

type Priority = 'High' | 'Medium' | 'Low';

@Component({
  selector: 'categoria-list-component',
  imports: [Grid, GridRow, GridCell, GridCellWidget, 
    MatTableModule, MatButtonModule, MatIconModule,
    MatFormFieldModule, MatSelectModule, MatInputModule, FormsModule, 
    ReactiveFormsModule, MatSortModule],
  templateUrl: './categoria-list.component.html',
  styleUrl: './categoria-list.component.scss',
})

export class CategoriaListComponent implements OnInit, AfterViewInit {
  Math = Math;
  displayedColumns: string[] = [];
  pageSizeOptions: number[] = [2, 5, 10, 20, 50, 100, 300];
  pageLengthOptions: number[] = [0];
  private _snackBar = inject(MatSnackBar);
  dataSource: MatTableDataSource<Categoria> = new MatTableDataSource<Categoria>();
  totalRecords: number = 0;
  totalPages: number = 0;
  pageSize: number = 10;
  pageIndex: number = 0;
  pageSizeControl = new FormControl(this.pageSize);
  pageIndexControl = new FormControl(this.pageIndex);
  sortedData = this.dataSource.data.slice();

  constructor(private categoriaService: CategoriaService, private dialog: MatDialog) {
  }

  sortData(sort: Sort) {
    const data = this.dataSource.data.slice();
    if (!sort.active || sort.direction === '') {
      this.sortedData = data;
      return;
    }

    this.sortedData = data.sort((a, b) => {
      const isAsc = sort.direction === 'asc';
      switch (sort.active) {
        case 'nombreCategoria':
          return compare(a.nombreCategoria, b.nombreCategoria, isAsc);
        case 'codigoPrefijo':
          return compare(a.codigoPrefijo, b.codigoPrefijo, isAsc);
        default:
          return 0;
      }
    });
  }

  ngOnInit(): void {
    this.displayedColumns = this.categoriaService.responseAttributes;
    this.loadCategorias();
  }

  loadCategorias(): void {
    this.categoriaService.getCategoria(this.pageIndex, this.pageSize).subscribe((categorias) => {
      this.dataSource.data = categorias.content; 
      this.totalRecords = categorias.totalElements;
      this.totalPages = categorias.totalPages;
      this.calculatePageOptions();
    });
  }

  onPageSizeChange(event: MatSelectChange): void {
    this.pageSize =  event.source.value; 
    this.pageIndex = 0;
    console.log(`Page changed to index: ${this.pageIndex}, page size: ${this.pageSize}, total records: ${this.totalRecords}`);
    this.loadCategorias();
  }

  onPageIndexChange(event: MatSelectChange): void {
    this.pageIndex =  event.source.value;
    console.log(`Page changed to index: ${this.pageIndex}, page size: ${this.pageSize}, total records: ${this.totalRecords}`);
    this.loadCategorias();
  }

  calculatePageOptions(): void {
    this.pageLengthOptions = [];
    for (let i = 0; i < this.totalPages; i++) {
      this.pageLengthOptions.push(i);
    }
  }
  ngAfterViewInit(): void {
  }

  openDelete(element: Categoria): void {
    const allowCancelRef = this.dialog.open(ConfirmDialogComponent, {
      data: { title: 'Esta acción no se puede deshacer.',
         message: '¿Realmente deseas eliminar la categoría ' + element.nombreCategoria + '?', allowCancel: false }
    });

    allowCancelRef.afterClosed().subscribe(allowCancel => {
      if(allowCancel) {
        console.log('Eliminar Registro');
        this.deleteCategoria(element.idCategoria);
      } else {
        console.log('No Eliminar Registro');
      }
    });
  }

  openForm(element?: Categoria): void {
    const dialogRef = this.dialog.open(CategoriaDialogComponent, {
      data: element ? { ...element } : { idCategoria: 0, nombreCategoria: '', codigoPrefijo: '' },
    });

    dialogRef.afterClosed().subscribe(categoria => {
      console.log('The dialog was closed');
      console.log('Result:', categoria);
      if (categoria !== undefined) {
        if (categoria.idCategoria) {
          console.log('Editar categoría con ID:', categoria.idCategoria);
          this.categoriaService.updateCategoria(categoria).subscribe(() => {
            this.loadCategorias();
          });
        } else {
          console.log('Crear nueva categoría');
          this.categoriaService.createCategoria(categoria).subscribe({
                  next: () => {
                  this.loadCategorias();
                  this._snackBar.openFromComponent(SuccessSnackBarContent, {
                    horizontalPosition: 'center',
                    verticalPosition: 'top',
                    duration: 3000,        
                    data: { messageLabel: 'Categoría eliminada correctamente.' },
                    panelClass: ['success-snackbar']
                  });
                },
                error: (err) => {
                  this._snackBar.openFromComponent(ErrorSnackBarContent, {
                    horizontalPosition: 'center',
                    verticalPosition: 'top',
                    duration: 3000,        
                    data: { messageLabel: 'Error al eliminar la categoría.' },
                    panelClass: ['error-snackbar']
                  });
                }
          });
        }
      }
    });

  }

  deleteCategoria(idCategoria: number): void {
    // Aquí puedes implementar la lógica para eliminar la categoría
    console.log('Eliminar categoría con ID:', idCategoria);
    this.categoriaService.deleteCategoria(idCategoria).subscribe({
      next: () => {
        this.loadCategorias();
        this._snackBar.openFromComponent(SuccessSnackBarContent, {
          horizontalPosition: 'center',
          verticalPosition: 'top',
          duration: 3000,        
          data: { messageLabel: 'Categoría eliminada correctamente.' },
          panelClass: ['success-snackbar']
        });
      },
      error: (err) => {
        this._snackBar.openFromComponent(ErrorSnackBarContent, {
          horizontalPosition: 'center',
          verticalPosition: 'top',
          duration: 3000,        
          data: { messageLabel: 'Error al eliminar la categoría.' },
          panelClass: ['error-snackbar']
        });
      }
    });
  }
}

function compare(a: number | string, b: number | string, isAsc: boolean) {
  return (a < b ? -1 : 1) * (isAsc ? 1 : -1);
}