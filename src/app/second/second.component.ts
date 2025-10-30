import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// Définir l'interface pour représenter un utilisateur
interface User {
  id: string;
  name: string;
  email: string;
}

@Component({
  selector: 'app-second',
  standalone: true,
  imports: [HttpClientModule, CommonModule, FormsModule],
  templateUrl: './second.component.html',
  styleUrls: ['./second.component.css']
})
export class SecondComponent implements OnInit {
  users: User[] = [];  // Tableau d'utilisateurs
  isLoading: boolean = true;  // Indicateur de chargement
  errorMessage: string = '';  // Message d'erreur en cas d'échec de la requête

  // Propriété pour stocker les données du nouvel utilisateur
  newUser = {
    name: '',
    email: ''
  };

  constructor(private http: HttpClient) { }

  ngOnInit() {
    // Effectuer une requête HTTP GET vers l'API pour récupérer tous les utilisateurs
    this.http.get<User[]>('http://localhost:8080/affiche')
      .subscribe({
        next: (data) => {
          // Log des données reçues de l'API
          this.users = data;  // Assigner les données aux utilisateurs
          this.isLoading = false;  // Changer l'état du chargement
        },
        error: (err) => {
          console.error('Erreur lors du chargement des données', err);  // Log des erreurs
          this.errorMessage = 'Erreur lors du chargement des données';  // Définir le message d'erreur
          this.isLoading = false;  // Changer l'état du chargement
        }
      });
  }

  // Fonction pour ajouter un utilisateur
  addUser() {
    const { name, email } = this.newUser;
    if (name && email) {
      // Effectuer une requête HTTP GET vers l'API pour ajouter un utilisateur
      this.http.get(`http://localhost:8080/addUser?name=${name}&email=${email}`)
        .subscribe({
          next: (response) => {
            console.log('Utilisateur ajouté avec succès!', response);
            // Rafraîchir la liste des utilisateurs après ajout
            this.ngOnInit();
            // Réinitialiser le formulaire
            this.newUser.name = '';
            this.newUser.email = '';
          },
          error: (err) => {
            console.error('Erreur lors de l\'ajout de l\'utilisateur', err);
            this.errorMessage = 'Erreur lors de l\'ajout de l\'utilisateur';
          }
        });
    } else {
      this.errorMessage = 'Veuillez remplir les deux champs (Nom et Email).';
    }
  }
}
