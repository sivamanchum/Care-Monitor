import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ServicesService {
items = 
 [
  { "id": 1, "name": "Aspirin", "description": "Used to reduce pain, fever, or inflammation" },
  { "id": 2, "name": "Insulin", "description": "Hormone therapy for managing diabetes" },
  { "id": 3, "name": "Amoxicillin", "description": "An antibiotic used to treat bacterial infections" },
  { "id": 4, "name": "Metformin", "description": "Oral medication for type 2 diabetes" },
  { "id": 5, "name": "Atorvastatin", "description": "Lowers cholesterol and reduces risk of heart disease" }
]

  constructor() { }
   getItems() {
    return this.items;
  }
}
