import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

// Interface para o objeto paciente
interface Patient {
  id: number;
  nome: string;
  sobrenome: string;
  cpf: string;
  telefone: string;
  dataNascimento?: string;
  genero?: string;
  endereco?: string;
  email?: string;
  ativo: boolean;
}

@Component({
  selector: 'app-pacientes',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './pacientes.component.html',
  styleUrl: './pacientes.component.css'
})
export class PacientesComponent implements OnInit {
  // Controle dos modais
  showModal = false;
  showEditModal = false;
  showDeactivateConfirmation = false;
  patientForm!: FormGroup;
  editPatientForm!: FormGroup;
  selectedPatient: Patient | null = null;
  pendingAppointments = 2; // Exemplo de número de consultas pendentes

  // Lista de opções de gênero
  genders = ['Masculino', 'Feminino', 'Outro', 'Prefiro não informar'];

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.initForm();
    this.initEditForm();
  }

  initForm() {
    this.patientForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      dateOfBirth: ['', Validators.required],
      gender: [''],
      address: [''],
      phone: ['', Validators.required],
      email: ['', [Validators.email]]
    });
  }

  initEditForm() {
    this.editPatientForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      cpf: ['', Validators.required],
      dateOfBirth: [''],
      gender: [''],
      address: [''],
      phone: ['', Validators.required],
      email: ['', [Validators.email]]
    });
  }

  toggleModal() {
    this.showModal = !this.showModal;
    if (this.showModal) {
      this.patientForm.reset();
    }
  }

  toggleEditModal(patient?: Patient) {
    this.showEditModal = !this.showEditModal;

    if (this.showEditModal && patient) {
      this.selectedPatient = patient;
      const nameParts = patient.nome.split(' ');
      const firstName = nameParts[0];
      const lastName = nameParts.slice(1).join(' ');

      this.editPatientForm.patchValue({
        firstName: firstName,
        lastName: lastName || patient.sobrenome,
        cpf: patient.cpf,
        phone: patient.telefone,
        email: patient.email || '',
        dateOfBirth: patient.dataNascimento || '',
        gender: patient.genero || '',
        address: patient.endereco || ''
      });
    } else {
      this.selectedPatient = null;
    }
  }

  submitForm() {
    if (this.patientForm.valid) {
      const newPatient: Patient = {
        id: this.pacientes.length + 1,
        nome: this.patientForm.value.firstName || '',
        sobrenome: this.patientForm.value.lastName || '',
        cpf: this.generateRandomCPF(),
        telefone: this.patientForm.value.phone || '',
        dataNascimento: this.patientForm.value.dateOfBirth || '',
        genero: this.patientForm.value.gender || '',
        endereco: this.patientForm.value.address || '',
        email: this.patientForm.value.email || '',
        ativo: true
      };

      this.pacientes.push(newPatient);
      this.toggleModal();
    }
  }

  saveChanges() {
    if (this.editPatientForm.valid && this.selectedPatient) {
      const index = this.pacientes.findIndex(p => p.id === this.selectedPatient?.id);

      if (index !== -1) {
        // Update the patient object with new values
        this.pacientes[index] = {
          ...this.pacientes[index],
          nome: this.editPatientForm.value.firstName || this.pacientes[index].nome,
          sobrenome: this.editPatientForm.value.lastName || this.pacientes[index].sobrenome,
          cpf: this.editPatientForm.value.cpf || this.pacientes[index].cpf,
          telefone: this.editPatientForm.value.phone || this.pacientes[index].telefone,
          email: this.editPatientForm.value.email || undefined,
          dataNascimento: this.editPatientForm.value.dateOfBirth || undefined,
          genero: this.editPatientForm.value.gender || undefined,
          endereco: this.editPatientForm.value.address || undefined
        };
      }
      this.toggleEditModal();
    }
  }

  deactivateProfile() {
    // Show confirmation dialog instead of immediately deactivating
    this.showDeactivateConfirmation = true;
  }

  confirmDeactivation() {
    if (this.selectedPatient) {
      const index = this.pacientes.findIndex(p => p.id === this.selectedPatient?.id);

      if (index !== -1) {
        this.pacientes[index].ativo = false;
      }

      this.cancelDeactivation();
      this.toggleEditModal();
    }
  }

  cancelDeactivation() {
    this.showDeactivateConfirmation = false;
  }

  // Função para gerar CPF aleatório (apenas para exemplo)
  generateRandomCPF(): string {
    return Math.floor(100000000 + Math.random() * 900000000).toString().padStart(11, '0');
  }

  // Formata CPF para exibição
  formatCPF(cpf: string): string {
    return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  }

  // Formata telefone para exibição
  formatPhone(phone: string): string {
    if (phone.length === 11) {
      return `(${phone.substring(0, 2)}) ${phone.substring(2, 7)}-${phone.substring(7)}`;
    } else if (phone.length === 10) {
      return `(${phone.substring(0, 2)}) ${phone.substring(2, 6)}-${phone.substring(6)}`;
    }
    return phone;
  }

  // Dados de exemplo dos pacientes
  pacientes: Patient[] = [
    {
      id: 1,
      nome: 'João',
      sobrenome: 'Silva',
      cpf: '12345678901',
      telefone: '11987654321',
      dataNascimento: '1985-05-15',
      genero: 'Masculino',
      endereco: 'Rua das Flores, 123',
      email: 'joao.silva@email.com',
      ativo: true
    },
    {
      id: 2,
      nome: 'Maria',
      sobrenome: 'Santos',
      cpf: '10987654321',
      telefone: '11912345678',
      dataNascimento: '1990-10-20',
      genero: 'Feminino',
      endereco: 'Av. Paulista, 1000',
      email: 'maria.santos@email.com',
      ativo: true
    },
    {
      id: 3,
      nome: 'Pedro',
      sobrenome: 'Oliveira',
      cpf: '23456789012',
      telefone: '11998765432',
      dataNascimento: '1978-12-03',
      genero: 'Masculino',
      endereco: 'Rua Augusta, 500',
      email: 'pedro.oliveira@email.com',
      ativo: true
    },
    {
      id: 4,
      nome: 'Ana',
      sobrenome: 'Costa',
      cpf: '34567890123',
      telefone: '11987651234',
      dataNascimento: '1995-03-25',
      genero: 'Feminino',
      endereco: 'Rua Oscar Freire, 200',
      email: 'ana.costa@email.com',
      ativo: true
    },
    {
      id: 5,
      nome: 'Carlos',
      sobrenome: 'Souza',
      cpf: '45678901234',
      telefone: '11912348765',
      dataNascimento: '1982-08-17',
      genero: 'Masculino',
      endereco: 'Av. Brigadeiro Faria Lima, 1500',
      email: 'carlos.souza@email.com',
      ativo: true
    },
    {
      id: 6,
      nome: 'Lúcia',
      sobrenome: 'Ferreira',
      cpf: '56789012345',
      telefone: '11954321678',
      dataNascimento: '1988-01-30',
      genero: 'Feminino',
      endereco: 'Rua Consolação, 750',
      email: 'lucia.ferreira@email.com',
      ativo: true
    }
  ];
}
