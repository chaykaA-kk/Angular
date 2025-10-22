import { Routes } from '@angular/router';
import { TableauxComponent } from './tableaux/tableaux.component';
import { AddTableauComponent } from './add-tableau/add-tableau.component';
import { UpdateTableauComponent } from './update-tableau/update-tableau.component';
export const routes: Routes = [
  { path: "tableaux", component: TableauxComponent },
  { path: "add-tableau", component: AddTableauComponent },
  { path: "updateTableau/:id", component: UpdateTableauComponent },
  { path: "", redirectTo: "tableaux", pathMatch: "full" }
];