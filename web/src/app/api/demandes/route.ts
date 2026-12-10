import { NextRequest, NextResponse } from 'next/server'
import { supabase, supabaseReady } from '@/lib/supabase'
import type { DemandeLanding } from '@/lib/supabase'

// POST /api/demandes — Enregistre une demande depuis le formulaire landing page
export async function POST(req: NextRequest) {
  if (!supabaseReady) {
    return NextResponse.json({ error: 'Base de données non configurée' }, { status: 503 })
  }
  try {
    const body: DemandeLanding = await req.json()

    if (!body.nom || !body.telephone) {
      return NextResponse.json({ error: 'Nom et téléphone obligatoires' }, { status: 400 })
    }

    const { data, error } = await supabase
      .from('demandes_landing')
      .insert([{
        nom: body.nom,
        telephone: body.telephone,
        depart: body.depart,
        arrivee: body.arrivee,
        type_besoin: body.type_besoin,
        description: body.description,
        type_vehicule: body.type_vehicule,
        aide_chargement: body.aide_chargement ?? false,
        date_souhaitee: body.date_souhaitee,
        message: body.message,
        statut: 'nouveau',
      }])
      .select()
      .single()

    if (error) {
      console.error('[API /demandes]', error)
      return NextResponse.json({ error: 'Erreur lors de l\'enregistrement' }, { status: 500 })
    }

    return NextResponse.json({ success: true, id: data.id }, { status: 201 })
  } catch (e) {
    console.error('[API /demandes]', e)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}

// GET /api/demandes — Liste les demandes (admin uniquement, à protéger avec auth)
export async function GET() {
  const { data, error } = await supabase
    .from('demandes_landing')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(100)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}
