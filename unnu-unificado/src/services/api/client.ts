// ============================================
// API SERVICE - Camada de abstração para chamadas API
// ============================================

import { Event, Ticket, NetworkingProfile, ChatMessage, Invoice } from '../../types';

/**
 * Configuração base da API
 */
const API_CONFIG = {
  baseURL: process.env.VITE_API_URL || '/api',
  timeout: 10000,
};

/**
 * Cliente HTTP genérico
 */
class ApiClient {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  async get<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${this.baseURL}${endpoint}`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return response.json();
  }

  async post<T>(endpoint: string, data: any): Promise<T> {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return response.json();
  }

  async put<T>(endpoint: string, data: any): Promise<T> {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return response.json();
  }

  async delete<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return response.json();
  }
}

const apiClient = new ApiClient(API_CONFIG.baseURL);

/**
 * API de Eventos
 */
export const eventsApi = {
  getAll: () => apiClient.get<Event[]>('/events'),
  getById: (id: string) => apiClient.get<Event>(`/events/${id}`),
  create: (event: Partial<Event>) => apiClient.post<Event>('/events', event),
  update: (id: string, event: Partial<Event>) => apiClient.put<Event>(`/events/${id}`, event),
  delete: (id: string) => apiClient.delete(`/events/${id}`),
};

/**
 * API de Tickets
 */
export const ticketsApi = {
  getAll: () => apiClient.get<Ticket[]>('/tickets'),
  getById: (id: string) => apiClient.get<Ticket>(`/tickets/${id}`),
  purchase: (eventId: string, data: any) => apiClient.post<Ticket>('/tickets/purchase', { eventId, ...data }),
};

/**
 * API de Autenticação
 */
export const authApi = {
  login: (email: string, password: string, role: string) => 
    apiClient.post<{ token: string; user: any }>('/auth/login', { email, password, role }),
  register: (data: any) => 
    apiClient.post<{ token: string; user: any }>('/auth/register', data),
  logout: () => 
    apiClient.post('/auth/logout', {}),
};

/**
 * API de Networking
 */
export const networkingApi = {
  getProfiles: (eventId: string) => 
    apiClient.get<NetworkingProfile[]>(`/networking/${eventId}/profiles`),
  getMatches: (eventId: string) => 
    apiClient.get<NetworkingProfile[]>(`/networking/${eventId}/matches`),
  sendLike: (profileId: string) => 
    apiClient.post(`/networking/like`, { profileId }),
};

export { apiClient };

