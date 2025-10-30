import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-vente',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './vente.component.html',
  styleUrls: ['./vente.component.css']
})
export class VenteComponent implements OnInit {

  nom: string = '';
  description: string = '';
  owner: string = '';
  place: string = '';
  superficie: string = '';
  prixPropose: string = '';  // Pour stocker le prix proposé
  typePaiement: string = '';
  username: string | null = null;
  constructor(private http: HttpClient) { }// Pour stocker le type de paiement

  ngOnInit(): void {
    // Récupérer les données du localStorage
    this.username = sessionStorage.getItem('username');
    this.nom = localStorage.getItem('nom') || 'Nom du terrain non défini';
    this.description = localStorage.getItem('description') || 'Aucune description disponible';
    this.owner = localStorage.getItem('owner') || 'Propriétaire non défini';
    this.place = localStorage.getItem('place') || 'Lieu non défini';
    this.superficie = localStorage.getItem('superficie') || 'Superficie non définie';
  }

  // Méthode pour soumettre le formulaire d'achat (facultatif)
  submitForm(): void {
    // Créer l'URL avec les paramètres du formulaire
    const url = `http://localhost:8080/addUser?vendeur=${this.owner}&acheteur=${this.username}&superficie=${this.superficie}&nomTerrain=${this.nom}&description=${this.description}&lieu=${this.place}&prixPropose=${this.prixPropose}&typePaiement=${this.typePaiement}`;

    // Faire la requête GET pour envoyer les données au backend
    this.http.get(url).subscribe({
      next: () => {
        // Gérer la réponse du backend
        alert("Détails de l'achat envoyés avec succès!");

        // Rafraîchir ou réinitialiser le formulaire ou l'état si nécessaire

      },
      error: (err) => {
        console.error('Erreur:', err);
        // Gérer les erreurs
        alert("Erreur lors de l'envoi des données.");


      }
    });
  }
}
