import type { Museum } from '../models/museum';

const API_URL = 'https://museumapi.hackeuse.fr/museums';

export async function getMuseums(): Promise<Museum[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Impossible d'avoir les musée");
  }

  return response.json();
}

export async function getMuseumById(id: string): Promise<Museum> {
  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Impossible de récupérer le musée.");
  }

  return response.json();
}