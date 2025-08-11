import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

// Interface para o objeto médico
interface Doctor {
  id: number;
  nome: string;
  especialidade: string;
  crm: string;
  local: string;
  ativo: boolean;
  email?: string;
  telefone?: string;
  bio?: string;
}

@Component({
  selector: 'app-medicos',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './medicos.component.html',
  styleUrl: './medicos.component.css'
})
export class MedicosComponent implements OnInit {
  // Controle dos modais
  showModal = false;
  showEditModal = false;
  showDeactivateConfirmation = false;
  doctorForm!: FormGroup;
  editDoctorForm!: FormGroup;
  selectedDoctor: Doctor | null = null;
  pendingAppointments = 3; // Exemplo de número de consultas pendentes

  // Lista de especialidades para o select
  specialties = [
    'Cardiologia', 'Dermatologia', 'Neurologia', 'Ortopedia',
    'Pediatria', 'Oftalmologia', 'Ginecologia', 'Urologia',
    'Psiquiatria', 'Endocrinologia', 'Otorrinolaringologia'
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.initForm();
    this.initEditForm();
  }

  initForm() {
    this.doctorForm = this.fb.group({
      fullName: ['', Validators.required],
      specialty: ['', Validators.required],
      crm: ['', Validators.required],
      phone: [''],
      location: ['']
    });
  }

  initEditForm() {
    this.editDoctorForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      specialty: ['', Validators.required],
      phone: [''],
      bio: ['']
    });
  }

  toggleModal() {
    this.showModal = !this.showModal;
    if (this.showModal) {
      this.doctorForm.reset();
    }
  }

  toggleEditModal(doctor?: Doctor) {
    this.showEditModal = !this.showEditModal;

    if (this.showEditModal && doctor) {
      this.selectedDoctor = doctor;
      this.editDoctorForm.patchValue({
        fullName: doctor.nome,
        email: doctor.email || `${doctor.nome.toLowerCase().replace(/\s+/g, '.')}@clinicconnect.com`,
        specialty: doctor.especialidade,
        phone: doctor.telefone || '',
        bio: doctor.bio || `Dedicated ${doctor.especialidade.toLowerCase()} specialist with expertise in patient care and treatment.`
      });
    } else {
      this.selectedDoctor = null;
    }
  }

  submitForm() {
    if (this.doctorForm.valid) {
      const newDoctor: Doctor = {
        id: this.medicos.length + 1,
        nome: this.doctorForm.value.fullName || '',
        especialidade: this.doctorForm.value.specialty || '',
        crm: this.doctorForm.value.crm || '',
        local: this.doctorForm.value.location || '',
        ativo: true
      };

      this.medicos.push(newDoctor);
      this.toggleModal();
    }
  }

  saveChanges() {
    if (this.editDoctorForm.valid && this.selectedDoctor) {
      const index = this.medicos.findIndex(m => m.id === this.selectedDoctor?.id);

      if (index !== -1) {
        // Update the doctor object with new values
        this.medicos[index] = {
          ...this.medicos[index],
          nome: this.editDoctorForm.value.fullName || this.medicos[index].nome,
          especialidade: this.editDoctorForm.value.specialty || this.medicos[index].especialidade,
          email: this.editDoctorForm.value.email || undefined,
          telefone: this.editDoctorForm.value.phone || undefined,
          bio: this.editDoctorForm.value.bio || undefined
        };
      }
      this.toggleEditModal();
    }
  }

  deactivateProfile(doctor?: Doctor) {
    if (doctor) {
      this.selectedDoctor = doctor;
    }

    if (!this.selectedDoctor) return;

    this.showDeactivateConfirmation = true;
  }

  confirmDeactivation() {
    if (this.selectedDoctor) {
      const index = this.medicos.findIndex(m => m.id === this.selectedDoctor?.id);

      if (index !== -1) {
        this.medicos[index].ativo = false;
      }
    }
    this.showDeactivateConfirmation = false;
    this.showEditModal = false; // Close edit modal if it was open

    // Show feedback message (could be enhanced with a toast notification)
    console.log('Perfil desativado com sucesso!');
  }

  cancelDeactivation() {
    this.showDeactivateConfirmation = false;
  }

  // Dados de exemplo dos médicos
  medicos: Doctor[] = [
    {
      id: 1,
      nome: 'Dr. Ricardo Almeida',
      especialidade: 'Cardiologia',
      crm: '123456',
      local: 'Clínica Central',
      ativo: true
    },
    {
      id: 2,
      nome: 'Dra. Sofia Pereira',
      especialidade: 'Dermatologia',
      crm: '654321',
      local: 'Hospital São Lucas',
      ativo: true
    },
    {
      id: 3,
      nome: 'Dr. Carlos Mendes',
      especialidade: 'Ortopedia',
      crm: '789012',
      local: 'Centro Médico ABC',
      ativo: true
    },
    {
      id: 4,
      nome: 'Dra. Amanda Rodrigues',
      especialidade: 'Neurologia',
      crm: '345678',
      local: 'Instituto Neurológico',
      ativo: true
    },
    {
      id: 5,
      nome: 'Dr. Fernando Costa',
      especialidade: 'Oftalmologia',
      crm: '234567',
      local: 'Centro Oftalmológico Vista',
      ativo: true
    },
    {
      id: 6,
      nome: 'Dra. Juliana Santos',
      especialidade: 'Pediatria',
      crm: '567890',
      local: 'Hospital Infantil Arco-Íris',
      ativo: true
    }
  ];
}
