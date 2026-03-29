import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { LoginComponent } from './features/login/login.component';
import { HomeComponent } from './features/home/home.component';
import { OrdenItemComponent } from './components/orden-item/orden-item.component';
// aqui se importan los módulos necesarios para la aplicación, como ReactiveFormsModule para manejar formularios reactivos y HttpClientModule para hacer peticiones HTTP al backend. También se importa el LoginComponent que es el componente que se va a usar para el login de la aplicación.
@NgModule({
  // en declarations se agregan los componentes que se van a usar en la aplicación, en este caso el LoginComponent
  declarations: [
    AppComponent,
    LoginComponent,
    HomeComponent,
    OrdenItemComponent
    
  ],
  // en los imports se agregan los módulos que se van a usar en la aplicación, en este caso ReactiveFormsModule para manejar formularios reactivos y HttpClientModule para hacer peticiones HTTP al backend
  imports: [
    BrowserModule,
    AppRoutingModule,
    // Agrega ReactiveFormsModule aquí
    ReactiveFormsModule,
    // me funciona el login pero no se conecta con el backend, por eso agrego HttpClientModule
    HttpClientModule
  ],
  // en providers se agregan los servicios que se van a usar en la aplicación, en este caso no hay ningún servicio por ahora
  providers: [],
  // en bootstrap se agrega el componente raíz de la aplicación, en este caso AppComponent
  bootstrap: [AppComponent]
})
export class AppModule { }
