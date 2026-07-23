import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, map, tap, throwError } from 'rxjs';
import { Reporte } from '../models/reporte.models';

@Injectable({
    providedIn: 'root'
})
export class ReporteService {
    private downloadReportUrl = 'http://localhost:8087/v1/reporte/xlsx';

    constructor(private http: HttpClient) {}

    downloadReport(): Observable<Reporte> {
        return this.http.get<Reporte>(this.downloadReportUrl);
    }
}