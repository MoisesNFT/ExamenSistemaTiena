import { Injectable, signal } from '@angular/core';
import { Cliente } from '../modelos/cliente.model';

@Injectable({
  providedIn: 'root',
})
export class ClienteServicio {
  private mensaje = signal<string>('Ingresar Datos');
  private lista_clientes = signal<Cliente[]>([]);
  //private lista_clientes2 = Cliente[];

  getMensaje(){
    return this.mensaje;
  }

  registrarCliente(cliente: Cliente){
    if(!cliente.nombre || !cliente.correo)
      this.mensaje.set("El nombre y el correo son obligatorios");

    this.lista_clientes.update(lista => [...lista, cliente]);
    //this.lista_clientes2.push(usuario);
    this.mensaje.set("Cliente registrado correctamente");
    console.log(this.lista_clientes());
    //console.log(this.cliente);
  }
}
