import { Component } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http'; // Assurez-vous d'importer HttpClient et HttpClientModule
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],  // Ajoutez HttpClientModule ici si nécessaire
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.css']
})
export class ChatbotComponent {
  
}
