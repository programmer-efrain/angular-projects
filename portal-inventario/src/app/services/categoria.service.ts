import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, map, tap, throwError } from 'rxjs';
import { Categoria } from '../models/categoria.models';


@Injectable({
  providedIn: 'root'
})
export class CategoriaService {
  responseAttributes: string[] = ['idCategoria', 'nombreCategoria', 'codigoPrefijo', 'acciones'];
  totalPages: number = 0;
  totalElements: number = 0;
  private allRecordsUrl = 'http://localhost:8084/v1/categorias/consultas';
  private createRecordUrl = 'http://localhost:8084/v1/categorias/crear';
  private updateRecordUrl = 'http://localhost:8084/v1/categorias/actualizar/{id}';
  private deleteRecordUrl = 'http://localhost:8084/v1/categorias/eliminar/{id}';

  constructor(private http: HttpClient) {}

  getCategoria(page: number, size: number): Observable<{ content: Categoria[], totalPages: number, totalElements: number }> {
    const url = `${this.allRecordsUrl}?page=${page}&size=${size}`;
    return this.http.get<{ content: Categoria[], totalPages: number, totalElements: number }>(url);
  }

  createCategoria(categoria: Categoria): Observable<Categoria> {
    console.log('Creating categoria:', categoria);
    return this.http.post<Categoria>(this.createRecordUrl, categoria).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('Error al agregar nuevo registro:', error.status, error.message);
        return throwError(() => error);
      })
    );
  }

  updateCategoria(categoria: Categoria): Observable<Categoria> {
    const url = this.updateRecordUrl.replace('{id}', String(categoria.idCategoria));
    console.log('Updating categoria with ID:', categoria.idCategoria);
    console.log('New categoria data:', categoria);
    return this.http.put<Categoria>(url, categoria).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('Error al actualizar:', error.status, error.message);
        return throwError(() => error);
      })
    );
  }

  deleteCategoria(idCategoria: number): Observable<void> {
    const url = this.deleteRecordUrl.replace('{id}', String(idCategoria));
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
