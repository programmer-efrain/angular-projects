import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, map, tap, throwError } from 'rxjs';
import { ActivoTecnologico } from '../models/activotecnologico.models';


@Injectable({
  providedIn: 'root'
})
export class ActivoTecnologicoService {
  responseAttributes: string[] = [
    'idActivoTecnico', 'folioInventario', 'numeroSerie', 
    'marcaModelo', 'estado', 'costoAdquisicion', 'fechaIngreso', 
    'nombreCategoria', 'codigoPrefijo', 'acciones'
  ];
  totalPages: number = 0;
  totalElements: number = 0;
  private allRecordsUrl = 'http://localhost:8080/v1/activostecnologicos/consultas';
  private createRecordUrl = 'http://localhost:8080/v1/activostecnologicos';
  private updateRecordUrl = 'http://localhost:8080/v1/activostecnologicos/{id}';
  private deleteRecordUrl = 'http://localhost:8080/v1/activostecnologicos/{id}';

  constructor(private http: HttpClient) {}

  getActivoTecnologico(page: number, size: number): Observable<{ content: ActivoTecnologico[], totalPages: number, totalElements: number }> {
    const url = `${this.allRecordsUrl}?page=${page}&size=${size}`;
    return this.http.get<{ content: ActivoTecnologico[], totalPages: number, totalElements: number }>(url);
  }

  createActivoTecnologico(activotecnologico: ActivoTecnologico): Observable<ActivoTecnologico> {
    console.log('Creating activos tecnologicos:', activotecnologico);
    return this.http.post<ActivoTecnologico>(this.createRecordUrl, activotecnologico).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('Error al agregar nuevo registro:', error.status, error.message);
        return throwError(() => error);
      })
    );
  }

  updateActivoTecnologico(activotecnologico: ActivoTecnologico): Observable<ActivoTecnologico> {
    const url = this.updateRecordUrl.replace('{id}', String(activotecnologico.idActivoTecnico));
    console.log('Updating activos tecnologicos with ID:', activotecnologico.idActivoTecnico);
    console.log('New activos tecnologicos data:', activotecnologico);
    return this.http.put<ActivoTecnologico>(url, activotecnologico).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('Error al actualizar:', error.status, error.message);
        return throwError(() => error);
      })
    );
  }

  deleteActivoTecnologico(idActivoTecnico: string): Observable<void> {
    const url = this.deleteRecordUrl.replace('{id}', idActivoTecnico);
    return this.http.delete<void>(url).pipe(
      tap(() => {}),
      catchError((error: HttpErrorResponse) => {
        console.error('Error al eliminar:', error.status, error.message);
        return throwError(() => error);
      })
    );
  }

  getTotalPages(): number {
    return this.totalPages;
  }

  getTotalElements(): number {
    return this.totalElements;
  }
}
