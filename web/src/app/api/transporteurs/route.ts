import { NextRequest, NextResponse } from 'next/server'
import { supabase, supabaseReady } from '@/lib/supabase'
import type { InscriptionTransporteur } from '@/lib/supabase'

// POST /api/transporteurs — Enregistre une inscription transporteur depuis la landing page
export async function POST(req: NextRequest) {
  if (!supabaseReady) {
    return NextResponse.json({ error: 'Base de données non configurée' }, { status: 503 })
  }
  try {
    const body: InscriptionTransporteur = await req.json()

    if (!body.nom || !body.telephone) {
      return NextResponse.json({ error: 'Nom et téléphone obligatoires' }, { status: 400 })
    }

    const { data, error } = await supabase
      .from('inscriptions_transporteurs')
      .insert([{
        nom: body.nom,
        telephone: body.telephone,
        commune: body.commune,
        type_vehicule: body.type_vehicule,
        zone_deplacement: body.zone_deplacement,
        disponibilite: body.disponibilite,
        services: body.services ?? [],
        message: body.message,
        statut: 'nouveau',
      }])
      .select()
      .single()

    if (error) {
      console.error('[API /transporteurs]', error)
      return NextResponse.json({ error: 'Erreur lors de l\'enregistrement' }, { status: 500 })
    }

    return NextResponse.json({ success: true, id: data.id }, { status: 201 })
  } catch (e) {
    console.error('[API /transporteurs]', e)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}

// GET /api/transporteurs — Liste les inscriptions (admin)
export async function GET() {
  const { data, error } = await supabase
    .from('inscriptions_transporteurs')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(100)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}
