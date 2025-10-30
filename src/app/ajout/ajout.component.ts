import { Component, OnInit } from '@angular/core';
import { createClient } from '@supabase/supabase-js';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-ajout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ajout.component.html',
  styleUrls: ['./ajout.component.css']
})
export class AjoutComponent implements OnInit {
  // Modèle pour un terrain avec id, nom, et prénom
  newTerrain = {
    id: null,
    owner: '',
    nom: '',
    place: '',
    superficie: null,
    statut: '', // Nouveau champ statut
    description: ''
  };
  newImage = {
    image: null,  // L'image sélectionnée sera stockée ici
    nomImage: ''  // Le nom de l'image
  };
  username: string | null = null;

  // URL et clé API Supabase
  private supabaseUrl: string = 'https://kojvjnlbeyarbmllatpw.supabase.co';
  private supabaseKey: string = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtvanZqbmxiZXlhcmJtbGxhdHB3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzI5NTYwODEsImV4cCI6MjA0ODUzMjA4MX0.CHk55xKXkCuUgNnvMybiz1gxsACfYenan5rEE3iL-TY'; // Remplacez par votre clé

  // Initialisation du client Supabase
  private supabase = createClient(this.supabaseUrl, this.supabaseKey);

  constructor() { }

  ngOnInit(): void {
    // Initialisation si nécessaire
    this.username = sessionStorage.getItem('username');
  }

  // Méthode pour traiter l'ajout du terrain et de l'image en même temps
  async onSubmit() {
    try {
      if (!this.newImage.image || !this.newImage.nomImage) {
        alert('Veuillez télécharger une image avant de soumettre le terrain.');
        return;
      }

      // 1. Upload de l'image
      const userFolder = this.username; // Nom de dossier basé sur l'utilisateur
      const imagePath = `${userFolder}/${this.newImage.nomImage}`; // Chemin d'accès avec le nom du dossier

      const { data: imageData, error: imageError } = await this.supabase
        .storage
        .from('radhifichier')
        .upload(imagePath, this.newImage.image);

      if (imageError) {
        console.error('Erreur lors de l\'upload de l\'image:', imageError.message);
        alert('Erreur lors de l\'upload de l\'image');
        return;
      }

      // Récupérer l'URL publique de l'image
      const imageUrl = `https://kojvjnlbeyarbmllatpw.supabase.co/storage/v1/object/public/radhifichier/${imagePath}`;
      console.log('Image téléchargée:', imageData);

      // 2. Ajouter le terrain avec l'URL de l'image
      const { data, error } = await this.supabase
        .from('radhi') // Nom de la table dans Supabase
        .insert([{
          nom: this.newTerrain.nom,
          owner: this.username,
          place: this.newTerrain.place,
          superficie: this.newTerrain.superficie,
          statut: this.newTerrain.statut,
          description: this.newTerrain.description,
          imageUrl: imageUrl // Sauvegarder l'URL de l'image dans le terrain
        }]);

      if (error) {
        console.error('Erreur lors de l\'ajout du terrain:', error.message);
        alert('Erreur lors de l\'ajout du terrain');
      } else {
        alert('Terrain ajouté avec succès!');
        console.log('Données ajoutées:', data);

        // Réinitialiser les champs après l'ajout
        this.newTerrain = { id: null, nom: '', place: '', superficie: null, statut: '', description: '', owner: '' };
        this.newImage = { image: null, nomImage: '' }; // Réinitialisation de l'image
      }
    } catch (error) {
      console.error('Erreur dans le processus d\'ajout:', error);
      alert('Erreur dans le processus d\'ajout');
    }
  }

  // Méthode pour gérer le changement de l'image
  onImageChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.newImage.image = file;
      this.newImage.nomImage = file.name;  // Le nom de l'image est enregistré
    }
  }
}
