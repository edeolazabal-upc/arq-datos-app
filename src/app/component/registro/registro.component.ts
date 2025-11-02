import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { SensoresService } from '../../service/sensores.service';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule],
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.css']
})
export class RegistroComponent {
  form;

  constructor(private fb: FormBuilder, private sensorService: SensoresService, private router: Router) {
    this.form = this.fb.group({
      dispositivoId: ['', Validators.required],
      temperatura: [null, Validators.required],
      vibracion: [null, Validators.required],
      humedad: [null, Validators.required]
    });
  }

  guardar() {
    if (this.form.valid) {
      const { dispositivoId, temperatura, vibracion, humedad } = this.form.value;
      const nuevo = {
        dispositivoId: dispositivoId ?? '',
        temperatura: typeof temperatura === 'number' ? temperatura : 0,
        vibracion: typeof vibracion === 'number' ? vibracion : 0,
        humedad: typeof humedad === 'number' ? humedad : 0,
        fechaRegistro: new Date().toISOString()
      };
      this.sensorService.addSensor(nuevo).subscribe(() => {
        alert('Sensor registrado correctamente');
        this.router.navigate(['/listado']);
      });
    }
  }

  salir() {
    this.router.navigate(['/listado']);
  }
}
