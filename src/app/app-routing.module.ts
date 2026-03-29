import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Importa tus componentes (ajusta la ruta según tu carpeta)
import { LoginComponent } from './features/login/login.component';
import { HomeComponent } from './features/home/home.component';

const routes: Routes = [
  { 
    path: 'login', 
    component: LoginComponent 
  },
  { 
    path: 'home', 
    component: HomeComponent 
  },
  // Redirige al login si la ruta está vacía
  { 
    path: '', 
    redirectTo: '/login', 
    pathMatch: 'full' 
  },
  // Redirige al login si la ruta no existe (comodín)
  { 
    path: '**', 
    redirectTo: '/login' 
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }