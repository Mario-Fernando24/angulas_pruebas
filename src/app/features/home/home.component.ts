import { Component, OnInit } from '@angular/core';
import { HomeService } from '../../services/home.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {

  ordenes: any[] = [];
  loading = true;

  constructor(private homeService: HomeService) {}

  ngOnInit(): void {
    // Carga las órdenes al iniciar el componente
    this.cargarOrdenes();
  }

  cargarOrdenes() {
    this.homeService.getOrdenes().subscribe({
      next: (resp) => {
        console.log('RESPUESTA API:', resp); // 👈 revisa aquí
        this.ordenes = resp.ordenes;
        this.loading = false;
      },
      error: (err) => {
        console.error('ERROR:', err);
        this.loading = false;
      }
    });
  }

  onVerOrden(orden: any) {
  console.log('Orden recibida del hijo:', orden);
  // aquí puedes hacer:
  // abrir modal
  // navegar
  // mostrar detalle
  alert(`Orden ID: ${orden.id}, Cliente: ${orden.cliente}, Total: ${orden}`); // ejemplo simple
 }
}