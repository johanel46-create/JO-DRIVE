import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
export const supabaseReady = !!(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)

// Types
export type Role = 'client' | 'transporteur' | 'admin'
export type StatutDemande = 'en_attente' | 'acceptee' | 'en_cours' | 'terminee' | 'annulee'
export type TypeBesoin = 'mobilite' | 'livraison' | 'course'
export type TypeVehicule = 'citadine' | 'berline' | 'suv' | 'fourgonnette' | 'fourgon_moyen' | 'grand_fourgon' | 'camion_benne'

export interface Profile {
  id: string
  role: Role
  nom: string | null
  prenom: string | null
  telephone: string | null
  whatsapp: string | null
  commune: string | null
  avatar_url: string | null
  created_at: string
  updated_at: string
}

export interface Demande {
  id: string
  client_id: string | null
  depart: string
  arrivee: string
  type_besoin: TypeBesoin
  description: string | null
  type_vehicule: TypeVehicule | null
  aide_chargement: boolean
  date_souhaitee: string | null
  statut: StatutDemande
  prix_estime: number | null
  prix_final: number | null
  transporteur_id: string | null
  vehicule_id: string | null
  message: string | null
  created_at: string
  updated_at: string
}

export interface InscriptionTransporteur {
  nom: string
  telephone: string
  commune?: string
  type_vehicule?: string
  zone_deplacement?: string
  disponibilite?: string
  services?: string[]
  message?: string
}

export interface DemandeLanding {
  nom: string
  telephone: string
  depart?: string
  arrivee?: string
  type_besoin?: string
  description?: string
  type_vehicule?: string
  aide_chargement?: boolean
  date_souhaitee?: string
  message?: string
}

// Tarifs par type de véhicule
export const TARIFS = {
  citadine:      { prise_en_charge: 3,  prix_km: 1.10, prix_min: 0.25, minimum: 10,  label: 'Citadine',      emoji: '🚗' },
  berline:       { prise_en_charge: 5,  prix_km: 1.40, prix_min: 0.30, minimum: 15,  label: 'Berline',       emoji: '🚙' },
  suv:           { prise_en_charge: 6,  prix_km: 1.60, prix_min: 0.35, minimum: 20,  label: 'SUV / 7 places',emoji: '🚐' },
  fourgonnette:  { prise_en_charge: 20, prix_km: 1.00, prix_min: 0.50, minimum: 30,  label: 'Fourgonnette',  emoji: '🚚' },
  fourgon_moyen: { prise_en_charge: 30, prix_km: 1.30, prix_min: 0.60, minimum: 45,  label: 'Fourgon moyen', emoji: '🚛' },
  grand_fourgon: { prise_en_charge: 40, prix_km: 1.60, prix_min: 0.70, minimum: 60,  label: 'Grand fourgon', emoji: '🚛' },
  camion_benne:  { prise_en_charge: 60, prix_km: 2.00, prix_min: 0.90, minimum: 90,  label: 'Camion-benne',  emoji: '🏗️' },
} as const

export function calculerPrix(typeVehicule: TypeVehicule, distanceKm: number, dureeMin: number): number {
  const tarif = TARIFS[typeVehicule]
  const prix = tarif.prise_en_charge + (distanceKm * tarif.prix_km) + (dureeMin * tarif.prix_min)
  return Math.max(prix, tarif.minimum)
}
