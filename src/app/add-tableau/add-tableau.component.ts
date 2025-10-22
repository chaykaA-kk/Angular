import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Tableau } from '../model/tableau.model';
import { TableauService } from '../services/tableau.service';
import { Router } from '@angular/router';
import { Categorie } from '../model/categorie.model';

@Component({
  selector: 'app-add-tableau',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-tableau.component.html',
  styleUrl: './add-tableau.component.css'
})
export class AddTableauComponent implements OnInit {
  newTableau = new Tableau();
  categories!: Categorie[];
  newIdCat!: number;
  newCategorie!: Categorie;

  constructor(
    private tableauService: TableauService,
    private router: Router
  ) { }

  ngOnInit(): void {
   // this.categories = this.tableauService.listeCategories();
  }

  addTableau() {
    //this.newCategorie = this.tableauService.consulterCategorie(this.newIdCat);
    this.newTableau.categorie = this.newCategorie;
    this.tableauService.ajouterTableau(this.newTableau);
    this.router.navigate(['tableaux']);
  }
}