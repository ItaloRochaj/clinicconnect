import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  // Dados de exemplo para o dashboard
  doctorCount: number = 15;
  patientCount: number = 250;
  appointmentsCount: number = 120;
  newPatients: number = 25;
  growthPercentage: number = 10;
}
