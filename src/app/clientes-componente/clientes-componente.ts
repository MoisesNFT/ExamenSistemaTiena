import { Component, signal } from '@angular/core';
import { ProductosComponente } from '../productos-componente/productos-componente';
import { FormsModule } from '@angular/forms';
import { ClienteServicio } from '../servicios/cliente-servicio';
import { Cliente } from '../modelos/cliente.model';
import { IndexDBServicio } from '../servicios/index-dbservicio';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-clientes-componente',
  imports: [FormsModule, CommonModule],
  templateUrl: './clientes-componente.html',
  styleUrl: './clientes-componente.css',
})
export class ClientesComponente {
  clientes = signal<Cliente[]>([]);
  
  nuevocliente = signal<Cliente>({
    nombre: '',
    apellido: '',
    correo: '',
    edad: null as number|null, 
    telefono: null as number|null 
  });

  constructor(private db : IndexDBServicio){

  }

  async registrar(){
    const cliente = this.nuevocliente();
    console.log("Cliente registrado", cliente)

    if(cliente.id){
      await this.db.actualizarCliente(cliente);
    } else {
      await this.db.agregarClientes(cliente);
    }

    this.clientes.set(await this.db.listarClientes());

  // limpiar formulario
  this.nuevocliente.set({
    nombre: '',
    apellido: '',
    correo: '',
    edad: 0, 
    telefono: 0 
  });
  }

  editar(cli: Cliente){
    this.nuevocliente.set({...cli});

  }

  async eliminar(id?: number){
    if(!id) return;

    await this.db.eliminarCliente(id);
    this.clientes.set(await this.db.listarClientes());
  }
}
