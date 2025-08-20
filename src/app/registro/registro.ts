import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validator, Validators } from '@angular/forms';
import { JsonPipe } from '@angular/common';
@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './registro.html',
  styleUrl: './registro.css'
})
export class Registro {
  private readonly MIN_NOMBRE =2;
  private readonly MIN_APELLIDO = 2;
  private readonly MIN_PASS = 6;

  //constructor( private fb: FormBuilder){}
  private fb = inject (FormBuilder)

  form = this.fb.nonNullable.group({
    nombre: ['',[Validators.required, Validators.minLength(this.MIN_NOMBRE)]],
    apellido: ['',[Validators.required, Validators.minLength(this.MIN_APELLIDO)]],
    email: ['',[Validators.required, Validators.email]],
    password: ['',[Validators.required, Validators.minLength(this.MIN_PASS)]],

});

get nombre() {return this.form.controls.nombre;}
get apellido(){return this.form.controls.apellido;}
get email(){return this.form.controls.email;}
get password(){return this.form.controls.password;}

onSubmit(){
  if (this.form.invalid) {
    this.form.markAllAsTouched();
    return;
  }
  console.log('Datos de registro', this.form.value);
  alert('Registro exitoso');
  this.form.reset({
    nombre: '',apellido:'',email:'',password:''
  });
}
}
