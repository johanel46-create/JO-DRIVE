import { NextRequest, NextResponse } from 'next/server'
import { supabase, supabaseReady } from '@/lib/supabase'

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  if (!supabaseReady) return NextResponse.json({ error: 'DB non configurée' }, { status: 503 })
  const body = await req.json()
  const { error } = await supabase.from('inscriptions_transporteurs').update({ statut: body.statut }).eq('id', params.id)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ success: true })
}
