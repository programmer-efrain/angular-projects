import { 
  AfterViewInit, Component,
  OnInit, ViewChild, inject, signal
 } from '@angular/core';
import { NgClass } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import {MatSnackBar} from '@angular/material/snack-bar';
import {SuccessSnackBarContent} from '../../components/snackbar/success-snackbar.content';
import { ErrorSnackBarContent } from '../../components/snackbar/error-snackbar.content';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import {Grid, GridRow, GridCell, GridCellWidget} from '@angular/aria/grid';
import {FormControl, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatInputModule} from '@angular/material/input';
import {MatSelectModule, MatSelectChange} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import { MatSortModule } from '@angular/material/sort';
import { ActivoTecnologicoService } from '../../services/activotecnologico.service';
import { ReporteService } from '../../services/reporte.service';
import { ActivoTecnologico } from '../../models/activotecnologico.models';
import { Reporte } from '../../models/reporte.models';
import { ConfirmDialogComponent } from '../../components/dialogs/confirm-dialog.component'
import {
  MatDialog,
} from '@angular/material/dialog';
import { ActivoTecnologicoDialogComponent } from '../dialog/activotecnologico-dialog.component';
import {MatProgressSpinner} from '@angular/material/progress-spinner';

@Component({
  selector: 'activotecnologico-list-component',
  imports: [MatTableModule, MatCardModule,
    Grid, GridRow, GridCell, GridCellWidget, 
    MatTableModule, MatButtonModule, MatIconModule,
    MatFormFieldModule, MatSelectModule, MatInputModule, FormsModule, 
    ReactiveFormsModule, MatSortModule, NgClass, MatProgressSpinner
  ],
  templateUrl: './activotecnologico-list.component.html',
  styleUrl: './activotecnologico-list.component.scss',
})
export class ActivoTecnologicoComponent implements OnInit, AfterViewInit {
  protected readonly showProgress = signal(false);
  Math = Math;
  displayedColumns: string[] = [];
  pageSizeOptions: number[] = [2, 5, 10, 20, 50, 100, 300];
  pageLengthOptions: number[] = [0];
  private _snackBar = inject(MatSnackBar);
  dataSource: MatTableDataSource<ActivoTecnologico> = new MatTableDataSource<ActivoTecnologico>();
  totalRecords: number = 0;
  totalPages: number = 0;
  pageSize: number = 10;
  pageIndex: number = 0;
  pageSizeControl = new FormControl(this.pageSize);
  pageIndexControl = new FormControl(this.pageIndex);
  reporte: Reporte | null = null;

  constructor(
    private activotecnologicoService: ActivoTecnologicoService,
    private reporteService: ReporteService,
    private dialog: MatDialog) {
  }

  ngOnInit(): void {
    this.displayedColumns = this.activotecnologicoService.responseAttributes;
    this.loadActivoTecnologico();
  }

  downloadReport(): void {
    console.log('[DONWLOAD] init getter file');
    this.showProgress.update(show => !show);
    this.reporteService.downloadReport().subscribe((response) => {
      console.log(response);
      this.reporte = response;

    console.log('HTTP: ' + this.reporte?.status);
    if(this.reporte?.status === 200) {
        // 1. Decodificar Base64 a cadena binaria
        const base64 = atob(this.reporte.fileBase64);

        // 2. Convertir cada caracter a su código ASCII
        const byteNumbers = new Array(base64.length);
        for (let i = 0; i < base64.length; i++) {
          byteNumbers[i] = base64.charCodeAt(i);
        }

        // 3. Crear un Uint8Array con los códigos
        const byteArray = new Uint8Array(byteNumbers);

        // 4. Crear un Blob con tipo texto plano
        const blob = new Blob([byteArray], { type: 'application/zip' });

        // 5. Crear un enlace temporal y disparar la descarga
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = this.reporte.fileName; // nombre del archivo
        a.click();
      
        // 6. Liberar el objeto URL
        setTimeout(() => {
          window.URL.revokeObjectURL(url);
          this.showProgress.update(show => !show);
          console.log('[DOWNLOAD] script timeout');
        }, 100);
    }
    });

    console.info('[DOWNLOAD] End getter file');
  }

  loadActivoTecnologico(): void {
    this.activotecnologicoService.getActivoTecnologico(
      this.pageIndex, this.pageSize).subscribe((activotecnologico) => {
        this.dataSource.data = activotecnologico.content; 
        this.totalRecords = activotecnologico.totalElements;
        this.totalPages = activotecnologico.totalPages;
        this.calculatePageOptions();
    });
  }

  onPageSizeChange(event: MatSelectChange): void {
    this.pageSize =  event.source.value; 
    this.pageIndex = 0;
    console.log(`Page changed to index: ${this.pageIndex}, page size: ${this.pageSize}, total records: ${this.totalRecords}`);
    this.loadActivoTecnologico();
  }

  onPageIndexChange(event: MatSelectChange): void {
    this.pageIndex =  event.source.value;
    console.log(`Page changed to index: ${this.pageIndex}, page size: ${this.pageSize}, total records: ${this.totalRecords}`);
    this.loadActivoTecnologico();
  }

  calculatePageOptions(): void {
    this.pageLengthOptions = [];
    for (let i = 0; i < this.totalPages; i++) {
      this.pageLengthOptions.push(i);
    }
  }

  ngAfterViewInit(): void {
  }

  openDelete(element: ActivoTecnologico): void {
    const allowCancelRef = this.dialog.open(ConfirmDialogComponent, {
      data: { title: 'Esta acción no se puede deshacer.',
         message: '¿Realmente deseas eliminar el activo tecnológico con folio ' + element.folioInventario + '?', allowCancel: false }
    });

    allowCancelRef.afterClosed().subscribe(allowCancel => {
      if(allowCancel) {
        console.log('Eliminar Registro');
        this.deleteActivoTecnologico(element.idActivoTecnico);
      } else {
        console.log('No Eliminar Registro');
      }
    });
  }

  openForm(element?: ActivoTecnologico): void {

    const dialogRef = this.dialog.open(ActivoTecnologicoDialogComponent, {
      data: element ? { ...element } : { idActivoTecnico: 0, folioInventario: '', 
        numeroSerie: '', marcaModelo: '', estado: '', costoAdquisicion: '',  fechaIngreso:'',
        categoria: {idCategoria: 0, nombreCategoria: '', codigoPrefijo: ''}
      },
    });

    dialogRef.afterClosed().subscribe(activotecnologico => {
      console.log('The dialog was closed');
      console.log('Result:', activotecnologico);
      if (activotecnologico !== undefined) {
        if (activotecnologico.idActivoTecnico) {
          console.log('Editar el Activo Tecnológico con ID:', activotecnologico.idActivoTecnico);
          this.activotecnologicoService.updateActivoTecnologico(activotecnologico).subscribe(() => {
            this.loadActivoTecnologico();
          });
        } else {
          console.log('Crear nuevo Activo Tecnológico');
          this.activotecnologicoService.createActivoTecnologico(activotecnologico).subscribe({
                  next: () => {
                  this.loadActivoTecnologico();
                  this._snackBar.openFromComponent(SuccessSnackBarContent, {
                    horizontalPosition: 'center',
                    verticalPosition: 'top',
                    duration: 3000,        
                    data: { messageLabel: 'Activo Tecnológico eliminado correctamente.' },
                    panelClass: ['success-snackbar']
                  });
                },
                error: (err) => {
                  this._snackBar.openFromComponent(ErrorSnackBarContent, {
                    horizontalPosition: 'center',
                    verticalPosition: 'top',
                    duration: 3000,        
                    data: { messageLabel: 'Error al eliminar el Activo Tecnológico.' },
                    panelClass: ['error-snackbar']
                  });
                }
          });
        }
      }
    });

  }

  deleteActivoTecnologico(idActivoTecnico: string): void {
    // Aquí puedes implementar la lógica para eliminar la categoría
    console.log('Eliminar Activo Tecnológico con ID:', idActivoTecnico);
    this.activotecnologicoService.deleteActivoTecnologico(idActivoTecnico).subscribe({
      next: () => {
        this.loadActivoTecnologico();
        this._snackBar.openFromComponent(SuccessSnackBarContent, {
          horizontalPosition: 'center',
          verticalPosition: 'top',
          duration: 3000,        
          data: { messageLabel: 'Activo Tecnológico eliminada correctamente.' },
          panelClass: ['success-snackbar']
        });
      },
      error: (err) => {
        this._snackBar.openFromComponent(ErrorSnackBarContent, {
          horizontalPosition: 'center',
          verticalPosition: 'top',
          duration: 3000,        
          data: { messageLabel: 'Error al eliminar el Activo Tecnológico.' },
          panelClass: ['error-snackbar']
        });
      }
    });
  }

  getClassEstado(estado: string): string {
    switch (estado.toLocaleLowerCase()) {
      case 'disponible':
        return 'estado-disponible';
      case 'asignado':
        return 'estado-asignado';
      case 'en mantenimiento':
        return 'estado-en-mantenimiento';
      case 'baja':
        return 'estado-baja';
      default:
        return '';
    }
  }
}

function compare(a: number | string, b: number | string, isAsc: boolean) {
  return (a < b ? -1 : 1) * (isAsc ? 1 : -1);
}