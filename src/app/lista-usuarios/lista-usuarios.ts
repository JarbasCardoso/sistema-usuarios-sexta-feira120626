import { Component, OnInit, inject } from '@angular/core';
import { UsuarioService } from '../services/usuario.service';
import DadosUsuario from '../models/usuario.model';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-lista-usuarios',
  imports: [CommonModule],
  templateUrl: './lista-usuarios.html',
  styleUrl: './lista-usuarios.css',
})
export class ListaUsuarios implements OnInit {
  private usuarioService = inject(UsuarioService);
  usuarios: DadosUsuario[] = [];
  ngOnInit(): void {
    this.usuarioService.get().subscribe({
      next: (dados) => {
        this.usuarios = dados;
      },
      error: (error) => {
        console.error('Erro ao buscar usuários:', error);
      }
    });
  }
}
