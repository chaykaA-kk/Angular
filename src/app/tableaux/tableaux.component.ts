import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Tableau } from '../model/tableau.model';
import { TableauService } from '../services/tableau.service';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-tableaux',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './tableaux.component.html',
  styleUrl: './tableaux.component.css'
})
export class TableauxComponent implements OnInit {
  tableaux!: Tableau[];

  constructor(private tableauService: TableauService) {
    //this.tableaux = tableauService.listeTableaux();
  }

  ngOnInit(): void {
    this.tableauService.listeTableaux().subscribe(tabs => {
      console.log(tabs);
      this.tableaux = tabs;
  }
    );}

  supprimerTableau(t: Tableau) {
    let conf = confirm("Êtes-vous sûr ?");
    if (conf)
      this.tableauService.supprimerTableau(t);
  }
}