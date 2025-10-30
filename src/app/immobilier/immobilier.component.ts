import { Component, OnInit } from '@angular/core';
import { createClient } from '@supabase/supabase-js';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
@Component({
  selector: 'app-immobilier',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './immobilier.component.html',
  styleUrl: './immobilier.component.css'
})
export class ImmobilierComponent implements OnInit {
  private supabaseUrl: string = 'https://kojvjnlbeyarbmllatpw.supabase.co';
  private supabaseKey: string = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtvanZqbmxiZXlhcmJtbGxhdHB3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzI5NTYwODEsImV4cCI6MjA0ODUzMjA4MX0.CHk55xKXkCuUgNnvMybiz1gxsACfYenan5rEE3iL-TY';

  // Initialisation du client Supabase
  private supabase = createClient(this.supabaseUrl, this.supabaseKey);

  // Liste pour stocker les données récupérées
  radhiData: any[] = [];

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.fetchData();
  }
  acheterTerrain(terrain: any) {


    // Stocker les valeurs du terrain dans le localStorage
    localStorage.setItem('nom', terrain.nom);
    localStorage.setItem('description', terrain.description);
    localStorage.setItem('owner', terrain.owner);
    localStorage.setItem('place', terrain.place);
    localStorage.setItem('superficie', terrain.superficie.toString()); // Assurez-vous que superficie est une chaîne de caractères

    this.router.navigate(['/vente']);


  }

  // Méthode pour récupérer les données de la table 'radhi'
  async fetchData() {
    try {
      const { data, error } = await this.supabase
        .from('radhi') // Nom de la table
        .select('*'); // Sélectionner toutes les colonnes

      if (error) {
        console.error('Erreur lors de la récupération des données:', error.message);
        return;
      }

      if (data) {
        this.radhiData = data; // Stocker les données récupérées

      }
    } catch (error) {
      console.error('Erreur inattendue:', error);
    }
  }
}

