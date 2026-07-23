import { Categoria } from './categoria.models'

export interface ActivoTecnologico {
    idActivoTecnico: string,
    folioInventario: string,
    numeroSerie: string,
    marcaModelo: string,
    estado: string,
    costoAdquisicion: number,
    fechaIngreso: string,
    categoria: Categoria,
}