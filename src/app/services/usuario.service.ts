import { Injectable, inject } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { environment } from "../../environments/environments";
import { Observable } from "rxjs";
import DadosUsuario from "../models/usuario.model";
import { AuthService } from "./auth.service";

@Injectable({ providedIn: 'root' })

export class UsuarioService {

  private http = inject(HttpClient);
  private url = environment.apiContatos;

  private authService = inject(AuthService);

  get(): Observable<DadosUsuario[]> {
    const url = this.url + '/usuarios';
    const token = this.authService.buscarToken();
    const headers = new HttpHeaders({
      'Authorization': 'Bearer ' + token
    });

    return this.http.get<DadosUsuario[]>(url, { headers });
  }

}