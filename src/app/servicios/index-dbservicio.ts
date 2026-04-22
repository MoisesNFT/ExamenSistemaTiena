import { Injectable } from '@angular/core';
import { IDBPDatabase, openDB } from 'idb';
import { Categoria } from '../modelos/categoria.model';
import { Producto } from '../modelos/producto.model';
import { Cliente } from '../modelos/cliente.model';

@Injectable({
  providedIn: 'root',
})
export class IndexDBServicio {
  initDB() {
    throw new Error('Method not implemented.');
  }
  
  private  dbPromise : Promise < IDBPDatabase >; 

  constructor ( ) { 
    this . dbPromise = openDB ( 'ventasdb' , 2 , { // Actualización del nombre y versión de la base de datos 
      upgrade ( db ) { // Esta función se llama si la base de datos es nueva o la versión se actualiza 
         // Crea un almacén de objetos para productos si no existe 

        if (!db. objectStoreNames . contains ( 'clientes' )) { 
          // createObjectStore(name, options)
           db. createObjectStore ( 'clientes' , { keyPath : 'id', autoIncrement: true }); // 'id' es la clave primaria
         }

        if (!db. objectStoreNames . contains ( 'categorias' )) { 
          // createObjectStore(name, options)
           db. createObjectStore ( 'categorias' , { keyPath : 'id', autoIncrement: true }); // 'id' es la clave primaria
         } 

        if (!db. objectStoreNames . contains ( 'productos' )) { 
          // createObjectStore(name, options)
           db. createObjectStore ( 'productos' , { keyPath : 'id', autoIncrement: true }); // 'id' es la clave primaria
         } 
      } 
    }); 
    console . log ( 'IndexedDB inicializado' , this . dbPromise ); 
  }

  
  // Categorias
  async guardarCategoria(categoria: any) {
    const db = await this.dbPromise;
    return db.put('categorias', categoria);
  }
  async obtenerCategoria(id: number) {
    return (await this.dbPromise).get('categorias', id);
  }

  async listarCategorias () : Promise<Categoria[]>{
    return (await this.dbPromise).getAll('categorias');
  }
  async actualizarCategoria(categoria : Categoria){}


  // Productos
  async agregarProductos(producto: Producto) {
    return (await this.dbPromise).add('productos',producto);
  }

  async todosProductos () : Promise<Producto[]>{
    return (await this.dbPromise).getAll('productos');
  }

  async eliminarProducto(id: number) {
  return (await this.dbPromise).delete('productos', id);
  }

  async actualizarProducto(producto: Producto) {
  if (!producto.id) {
    throw new Error('El producto debe tener id para actualizar');
  }

    return (await this.dbPromise).put('productos', producto);
  }


  //Clientes
  async agregarClientes(cliente: Cliente){
    return (await this.dbPromise).add('clientes',cliente);
  }

  async listarClientes () : Promise<Cliente[]>{
    return (await this.dbPromise).getAll('clientes');
  }

  async eliminarCliente(id: number) {
  return (await this.dbPromise).delete('clientes', id);
  }

  async actualizarCliente(cliente: Cliente) {
  if (!cliente.id) {
    throw new Error('El cliente debe tener id para actualizar');
  }

    return (await this.dbPromise).put('clientes', cliente);
  }
}
