import { Component, signal } from '@angular/core';
import { Categoria } from '../modelos/categoria.model';
import { IndexDBServicio } from '../servicios/index-dbservicio';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-categoria-componente',
  imports: [FormsModule , CommonModule],
  templateUrl: './categoria-componente.html',
  styleUrl: './categoria-componente.css',
})
export class CategoriaComponente {
  categorias = signal<Categoria[]>([]);

  nuevaCategoria = signal<Categoria>({
    nombre : ''
  });

  constructor(private db : IndexDBServicio){

  }

  async guardar() {
  await this.db.guardarCategoria(this.nuevaCategoria());

  this.categorias.set(await this.db.listarCategorias());

  this.nuevaCategoria.set({
    
    nombre: ''
  });
}
}
