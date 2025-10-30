import { Component, OnInit } from '@angular/core';
import { inject } from '@angular/core';
import { Firestore, collection, getDocs, getFirestore } from 'firebase/firestore';
import { initializeApp } from 'firebase/app';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

// Configuration Firebase
const firebaseConfig = {
  apiKey: "AIzaSyC3KjJQM-Y2p2ntMCrOIxzT99i-g3BSEao",
  authDomain: "stageradhi.firebaseapp.com",
  projectId: "stageradhi",
  storageBucket: "stageradhi.firebasestorage.app",
  messagingSenderId: "658036278421",
  appId: "1:658036278421:web:c450f9c821b77757ed479c",
  measurementId: "G-M8BDPRWSTQ"
};

@Component({
  selector: 'app-terrain',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './terrain.component.html',
  styleUrls: ['./terrain.component.css']
})
export class TerrainComponent implements OnInit {
  expandedCardIndex: number | null = null;
  terrains: any[] = [];
  username: string | null = null;
  private firestore: Firestore;

  constructor(private router: Router) {
    const app = initializeApp(firebaseConfig);
    this.firestore = getFirestore(app);
  }

  ngOnInit(): void {
    this.username = sessionStorage.getItem('username');
    this.fetchTerrains();
  }

  // Récupérer les terrains depuis Firestore
  fetchTerrains(): void {
    const terrainsCollection = collection(this.firestore, 'terrains');
    getDocs(terrainsCollection)
      .then((querySnapshot) => {
        this.terrains = querySnapshot.docs.map((doc) => doc.data());
      })
      .catch((error) => {
        console.error('Erreur lors de la récupération des terrains :', error);
      });
  }

  // Fonction pour gérer l'agrandissement des cartes
  toggleExpansion(index: number): void {
    if (this.expandedCardIndex === index) {
      this.expandedCardIndex = null;
    } else {
      this.expandedCardIndex = index;
    }
  }

  // Fonction pour la navigation
  navigateTo(route: string): void {
    this.router.navigate([route]);
  }

  // Vérifie si la route est active
  isActive(route: string): boolean {
    return this.router.url.includes(route);
  }

  // Réserver un terrain et stocker les informations dans localStorage
  reserveTerrain(terrain: any): void {
    localStorage.setItem('nom1', terrain.nom);
    localStorage.setItem('superficie1', terrain.superficie);
    localStorage.setItem('localisation1', terrain.place);
    localStorage.setItem('owner1', terrain.owner);
    localStorage.setItem('description1', terrain.description);
    localStorage.setItem('place1', terrain.place);

    // Rediriger vers le composant VenteAgri
    this.router.navigate(['/venteagri']);
  }
}
