import { Categorie } from "./categorie.model";

export class Tableau {
  idTableau?: number;
  nomTableau?: string;
  prixTableau?: number;
  dateCreation?: Date;
  categorie?: Categorie;
}