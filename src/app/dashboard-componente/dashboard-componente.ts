import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IndexDBServicio } from '../servicios/index-dbservicio';


@Component({
  selector: 'app-dashboard-componente',
  imports: [FormsModule,CommonModule],
  templateUrl: './dashboard-componente.html',
  styleUrl: './dashboard-componente.css',
})
export class DashboardComponente {
  clientes = signal<any[]>([]);
  productos = signal<any[]>([]);

  totalClientes = signal(0);
  totalProductos = signal(0);

  constructor(private db : IndexDBServicio) {}

  async ngOnInit() {
    await this.db.initDB();
    await this.cargarDatos();
  }

  async cargarDatos() {
    const clientes = await this.db.listarClientes();
    const productos = await this.db.todosProductos();

    this.clientes.set(clientes);
    this.productos.set(productos);

    this.totalClientes.set(clientes.length);
    this.totalProductos.set(productos.length);
  }
}
