import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { SensoresService } from '../../service/sensores.service';
import { Sensor } from '../../model/sensor';
@Component({
  selector: 'app-listado',
  standalone: true,
  imports: [
    CommonModule, MatTableModule, MatPaginatorModule, MatFormFieldModule,
    MatInputModule, MatButtonModule, MatIconModule
  ],
  templateUrl: './listado.component.html',
  styleUrl: './listado.component.css'
})
export class ListadoComponent implements OnInit {
  columnas: string[] = ['dispositivoId', 'temperatura', 'vibracion', 'humedad', 'fechaRegistro'];
  dataSource = new MatTableDataSource<Sensor>([]);
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private sensorService: SensoresService, private router: Router) {}

  ngOnInit() {
    this.cargarDatos();
  }

  cargarDatos() {
    this.sensorService.getSensores().subscribe(data => {
      this.dataSource.data = data;
      this.dataSource.paginator = this.paginator;
    });
  }

  applyFilter(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.dataSource.filter = value.trim().toLowerCase();
  }

  irARegistro() {
    this.router.navigate(['/registro']);
  }
}
