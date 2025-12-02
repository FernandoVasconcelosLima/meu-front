import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [CommonModule, FormsModule]
})
export class AppComponent {

  alunos: { nome: string; matricula: string; nota: number | null }[] = [];


 novoAluno = { nome: '', matricula: '', nota: null };


  adicionarAluno() {
    if (!this.novoAluno.nome || !this.novoAluno.matricula || this.novoAluno.nota === null) {
      return;
    }

    this.alunos.push({ ...this.novoAluno });

    this.novoAluno = { nome: '', matricula: '', nota: null };
  }

 excluirAluno(aluno: { nome: string; matricula: string; nota: number | null }) {
  this.alunos = this.alunos.filter(a => a !== aluno);
}

}
