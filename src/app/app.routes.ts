import { Routes } from '@angular/router';
import { ClientesComponente } from './clientes-componente/clientes-componente';
import { ProductosComponente } from './productos-componente/productos-componente';
import { CategoriaComponente } from './categoria-componente/categoria-componente';
import { DashboardComponente } from './dashboard-componente/dashboard-componente';

export const routes: Routes = [
    {path : 'dashboard', component: DashboardComponente},
    {path : 'clientes', component: ClientesComponente},
    {path : 'productos', component: ProductosComponente},
    {path : 'categorias', component: CategoriaComponente}
];
