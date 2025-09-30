import { Injectable } from '@angular/core';
import { Produit } from '../model/produit.model';

@Injectable({
  providedIn: 'root'
})
export class ProduitService {
  produits : Produit[]; //un tableau de Produit
  constructor() {
    this.produits = [
      { idProduit : 1,  nomProduit : "PC Asus", prixProduit : 2000, dateCreation : new Date("01/14/2020")},
      { idProduit : 2,  nomProduit : "Imprimante Epson", prixProduit : 1000, dateCreation : new Date("12/17/2022")},
      { idProduit : 3,  nomProduit :"Tablette Samsung", prixProduit : 900, dateCreation : new Date("18/07/2023")}
    ];
   }

    listeProduits():Produit[] {
      return this.produits;
    }

    ajouterProduit( prod: Produit){
      this.produits.push(prod);
    }
  }
