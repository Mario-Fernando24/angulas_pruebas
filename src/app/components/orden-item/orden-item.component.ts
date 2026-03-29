import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-orden-item',
  templateUrl: './orden-item.component.html',
  styleUrls: ['./orden-item.component.scss']
})
export class OrdenItemComponent implements OnInit {

  constructor() { }
  
  ngOnInit(): void {}

  // Recibe la orden desde el padre
  @Input() orden: any; 
  // Evento para enviar la orden al padre
  @Output() verOrden = new EventEmitter<any>(); 

  ver() {
    console.log("presionp");
    
    this.verOrden.emit(this.orden); // 👈 envía la orden al padre
  }

}
