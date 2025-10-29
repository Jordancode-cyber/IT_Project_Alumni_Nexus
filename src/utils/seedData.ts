import { apiRequest } from './supabase/client';
import { mockAlumni, mockEvents } from '../data/mockData';

export async function seedBackendData() {
  try {
    console.log('Checking if data needs to be seeded...');
    
    // Check if alumni data exists
    const { alumni } = await apiRequest('/alumni');
    
    if (!alumni || alumni.length === 0) {
      console.log('Seeding alumni data...');
      
      // Note: These calls will fail if user is not authenticated
      // The App.tsx will handle this gracefully
      for (const alumniData of mockAlumni) {
        try {
          await apiRequest('/alumni', {
            method: 'POST',
            body: JSON.stringify(alumniData),
          });
        } catch (error) {
          console.log('Could not seed alumni (auth required):', error);
          break;
        }
      }
    }

    // Check if events exist
    const { events } = await apiRequest('/events');
    
    if (!events || events.length === 0) {
      console.log('Seeding events data...');
      
      for (const eventData of mockEvents) {
        try {
          await apiRequest('/events', {
            method: 'POST',
            body: JSON.stringify(eventData),
          });
        } catch (error) {
          console.log('Could not seed events (auth required):', error);
          break;
        }
      }
    }

    console.log('Data seeding complete');
  } catch (error) {
    console.log('Data seeding skipped (backend not available or not authenticated)');
  }
}
