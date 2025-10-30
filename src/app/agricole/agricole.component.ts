import { Component } from '@angular/core';
import { Firestore, collection, addDoc, serverTimestamp } from '@angular/fire/firestore';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-agricole',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './agricole.component.html',
  styleUrls: ['./agricole.component.css']
})
export class AgricoleComponent {
  // Variables liées aux champs du formulaire
  nom: string = '';
  place: string = '';
  superficie: string = '';
  statut: string = '';
  description: string = '';
  owner: string | null = sessionStorage.getItem('username'); // Récupérer le nom d'utilisateur de localStorage
  message: string = '';

  constructor(private firestore: Firestore) { }

  // Fonction pour soumettre un nouveau terrain
  async submitTerrain() {
    if (this.nom && this.place && this.superficie && this.statut && this.description) {
      try {
        // Référence à la collection 'terrains'
        const terrainRef = collection(this.firestore, 'terrains');

        // Ajouter un document à la collection
        await addDoc(terrainRef, {
          nom: this.nom,
          place: this.place,
          superficie: this.superficie,
          statut: this.statut,
          description: this.description,
          owner: this.owner,
          timestamp: serverTimestamp() // Horodatage côté serveur
        });

        // Réinitialiser les champs après soumission
        this.nom = '';
        this.place = '';
        this.superficie = '';
        this.statut = '';
        this.description = '';
        this.message = 'Terrain ajouté avec succès !';
      } catch (error) {
        console.error('Erreur lors de l’ajout du terrain:', error);
        this.message = 'Une erreur est survenue. Veuillez réessayer.';
      }
    } else {
      this.message = 'Veuillez remplir tous les champs.';
    }
  }
}

