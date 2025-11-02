import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Sensor } from '../model/sensor';

@Injectable({ providedIn: 'root' })
export class SensoresService {
  private apiUrl = 'https://arq-datos-api.onrender.com/api/sensores';

  constructor(private http: HttpClient) {}

  getSensores(): Observable<Sensor[]> {
    return this.http.get<Sensor[]>(this.apiUrl);
  }

  addSensor(sensor: Sensor): Observable<Sensor> {
    return this.http.post<Sensor>(this.apiUrl, sensor);
  }
}
