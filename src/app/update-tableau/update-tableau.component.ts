import { Component, OnInit } from '@angular/core';
import { Tableau } from '../model/tableau.model';
import { ActivatedRoute, Router } from '@angular/router';
import { TableauService } from '../services/tableau.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Categorie } from '../model/categorie.model';

@Component({
  selector: 'app-update-tableau',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './update-tableau.component.html',
  styles: ``
})
export class UpdateTableauComponent implements OnInit {
  currentTableau = new Tableau();
  categories!: Categorie[];
  updatedCatId!: number;

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private tableauService: TableauService
  ) { }

  ngOnInit(): void {
    //this.categories = this.tableauService.listeCategories();
     //this.currentTableau = this.tableauService.consulterTableau(this.activatedRoute.snapshot.params['id']);
    this.updatedCatId = this.currentTableau.categorie!.idCat;
  }

  updateTableau() {
    //this.currentTableau.categorie = this.tableauService.consulterCategorie(this.updatedCatId);
    this.tableauService.updateTableau(this.currentTableau);
    this.router.navigate(['tableaux']);
  }
}