import { Injectable } from '@angular/core';
import { Tableau } from '../model/tableau.model';
import { Categorie } from '../model/categorie.model';
import { Observable, of } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';


const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

@Injectable({
  providedIn: 'root'
})
export class TableauService {
  apiURL: string = 'http://localhost:8081/tableaux/api';
  tableaux!: Tableau[];
  //tableau: Tableau;
  //categories: Categorie[];

  constructor( private http: HttpClient) {
   /*  this.categories = [
      { idCat: 1, nomCat: "Peinture" },
      { idCat: 2, nomCat: "Sculpture" }
    ];
 */
    /*this.tableaux = [
      { 
        idTableau: 1, 
        nomTableau: "La Joconde", 
        prixTableau: 850000000, 
        dateCreation: new Date("01/15/1503"),
        categorie: { idCat: 1, nomCat: "Peinture" }
      },
      { 
        idTableau: 2, 
        nomTableau: "La Nuit Étoilée", 
        prixTableau: 100000000, 
        dateCreation: new Date("06/18/1889"),
        categorie: { idCat: 1, nomCat: "Peinture" }
      },
      { 
        idTableau: 3, 
        nomTableau: "Les Tournesols", 
        prixTableau: 40000000, 
        dateCreation: new Date("08/01/1888"),
        categorie: { idCat: 1, nomCat: "Peinture" }
      }
    ];*/
  }

   listeTableaux(): Observable<Tableau[]> {
     return this.http.get<Tableau[]>('http://localhost:8081/tableaux/api'); 
    
  }

  ajouterTableau(tab: Tableau) {
    this.tableaux.push(tab);
  }

  supprimerTableau(tab: Tableau) {
    const index = this.tableaux.indexOf(tab, 0);
    if (index > -1) {
      this.tableaux.splice(index, 1);
    }
  }

   /* consulterTableau(id: number): Tableau {
    this.tableau = this.tableaux.find(t => t.idTableau == id)!;
    return this.tableau;
  }  */

  updateTableau(tab: Tableau) {
    const index = this.tableaux.indexOf(tab, 0);
    if (index > -1) {
      this.tableaux.splice(index, 1);
      this.tableaux.splice(index, 0, tab);
    }
  }

  /* listeCategories(): Categorie[] {
    return this.categories;
  }

  consulterCategorie(id: number): Categorie {
    return this.categories.find(cat => cat.idCat == id)!;
  } */
}