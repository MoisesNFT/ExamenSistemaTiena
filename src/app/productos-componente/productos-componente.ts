import { Component, signal } from '@angular/core';
import { Producto } from '../modelos/producto.model';
import { FormsModule, NgForm } from '@angular/forms';
import { Categoria } from '../modelos/categoria.model';
import { IndexDBServicio } from '../servicios/index-dbservicio';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-productos-componente',
  imports: [FormsModule, CommonModule],
  templateUrl: './productos-componente.html',
  styleUrl: './productos-componente.css',
})
export class ProductosComponente {
  productos = signal<Producto[]>([]);
  categorias = signal<Categoria[]>([]);

  nuevoProdc = signal<Producto>({
    nombre : '',
    precio : 0,
    stock : 0,
    categoriaId : 0
  });

  constructor(private db : IndexDBServicio){
    this.iniciar();
  }

  async iniciar(){

    const categorias = await this.db.listarCategorias();

    if (categorias.length === 0) {
      await this.db.guardarCategoria({ nombre: 'Telefonos' });
      await this.db.guardarCategoria({ nombre: 'Laptops' });
      await this.db.guardarCategoria({ nombre: 'Tablets' });
    }

    this.categorias.set(await this.db.listarCategorias());
    /*this.db.guardarCategoria({nombre: 'Teléfonos'});
    this.db.guardarCategoria({nombre: 'Laptops'});
    this.db.guardarCategoria({nombre: 'Tablets'});
    this.categorias.set(await this.db.listarCategorias());
    console.log(this.categorias());*/
  }

  async guardar(){
  const producto = this.nuevoProdc();

  if(producto.id){
    await this.db.actualizarProducto(producto);
  } else {
    await this.db.agregarProductos(producto);
  }

  this.productos.set(await this.db.todosProductos());

  // limpiar formulario
  this.nuevoProdc.set({
    nombre: '',
    precio: 0,
    stock: 0,
    categoriaId: 0
  });
  }

  obtenerNombreCategoria(id: number){
    return this.categorias().find(c => c.id == id)?.nombre || 'Sin categoria';
  }


  editar(prod: Producto){
    this.nuevoProdc.set({...prod});
  }
  
  async eliminar(id?: number){
    if(!id) return;

    await this.db.eliminarProducto(id);
    this.productos.set(await this.db.todosProductos());
  }

}
