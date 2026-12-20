'use client'

import { useState, useEffect } from 'react'

const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'jodrive2024'

interface Demande {
  id: string
  nom: string
  telephone: string
  depart: string
  arrivee: string
  type_besoin: string
  description: string
  type_vehicule: string
  aide_chargement: boolean
  date_souhaitee: string
  message: string
  statut: string
  created_at: string
}

interface Transporteur {
  id: string
  nom: string
  telephone: string
  commune: string
  type_vehicule: string
  zone_deplacement: string
  disponibilite: string
  services: string[]
  message: string
  statut: string
  created_at: string
}

type Tab = 'demandes' | 'transporteurs'
type StatutDemande = 'nouveau' | 'traite' | 'annule'
type StatutTransporteur = 'nouveau' | 'contacte' | 'valide' | 'refuse'

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}

function whatsappUrl(tel: string, msg: string) {
  const clean = tel.replace(/\D/g, '')
  return `https://wa.me/${clean}?text=${encodeURIComponent(msg)}`
}

function StatutBadge({ statut }: { statut: string }) {
  const colors: Record<string, string> = {
    nouveau: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    traite: 'bg-green-500/20 text-green-400 border-green-500/30',
    contacte: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    valide: 'bg-green-500/20 text-green-400 border-green-500/30',
    refuse: 'bg-red-500/20 text-red-400 border-red-500/30',
    annule: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
  }
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${colors[statut] || colors.nouveau}`}>
      {statut.charAt(0).toUpperCase() + statut.slice(1)}
    </span>
  )
}

export default function AdminPage() {
  const [auth, setAuth] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [tab, setTab] = useState<Tab>('demandes')
  const [demandes, setDemandes] = useState<Demande[]>([])
  const [transporteurs, setTransporteurs] = useState<Transporteur[]>([])
  const [loading, setLoading] = useState(false)
  const [dbReady, setDbReady] = useState(true)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('jodrive_admin_auth')
      if (saved === 'true') setAuth(true)
    }
  }, [])

  useEffect(() => {
    if (auth) fetchData()
  }, [auth, tab])

  async function fetchData() {
    setLoading(true)
    try {
      const route = tab === 'demandes' ? '/api/demandes' : '/api/transporteurs'
      const res = await fetch(route)
      const data = await res.json()
      if (res.status === 503) {
        setDbReady(false)
      } else if (tab === 'demandes') {
        setDemandes(Array.isArray(data) ? data : [])
        setDbReady(true)
      } else {
        setTransporteurs(Array.isArray(data) ? data : [])
        setDbReady(true)
      }
    } catch {
      setDbReady(false)
    }
    setLoading(false)
  }

  async function updateStatut(id: string, type: Tab, statut: string) {
    const route = type === 'demandes' ? `/api/demandes/${id}` : `/api/transporteurs/${id}`
    await fetch(route, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ statut }) })
    fetchData()
  }

  function login() {
    if (password === ADMIN_PASSWORD) {
      setAuth(true)
      localStorage.setItem('jodrive_admin_auth', 'true')
      setError('')
    } else {
      setError('Mot de passe incorrect')
    }
  }

  function logout() {
    setAuth(false)
    localStorage.removeItem('jodrive_admin_auth')
  }

  if (!auth) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center p-4">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <span className="text-3xl font-black tracking-tight text-white">JO<span className="text-[#E30613]">'</span>DRIVE</span>
            <p className="text-white/40 text-sm mt-2">Administration</p>
          </div>
          <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-6 space-y-4">
            <input
              type="password"
              placeholder="Mot de passe admin"
              value={password}
              onChange={e => setPassword(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && login()}
              className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#E30613]/50"
            />
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button onClick={login} className="w-full bg-[#E30613] text-white font-semibold py-3 rounded-xl hover:bg-[#c0040f] transition-colors">
              Accéder au tableau de bord
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      {/* Header */}
      <header className="border-b border-white/10 px-4 py-4 flex items-center justify-between">
        <div>
          <span className="text-xl font-black tracking-tight">JO<span className="text-[#E30613]">'</span>DRIVE</span>
          <span className="text-white/40 text-sm ml-2">Admin</span>
        </div>
        <button onClick={logout} className="text-white/40 hover:text-white text-sm transition-colors">Déconnexion</button>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-6">

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {(['demandes', 'transporteurs'] as Tab[]).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all ${tab === t ? 'bg-[#E30613] text-white' : 'bg-white/[0.04] text-white/50 border border-white/10 hover:border-white/20'}`}
            >
              {t === 'demandes' ? '📦 Demandes clients' : '🚚 Transporteurs'}
            </button>
          ))}
          <button onClick={fetchData} className="ml-auto px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white/50 hover:text-white text-sm transition-colors">
            ↻ Actualiser
          </button>
        </div>

        {/* DB not ready banner */}
        {!dbReady && (
          <div className="mb-6 bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 text-yellow-400 text-sm">
            <strong>Base de données non connectée.</strong> Configure les variables Supabase dans Vercel pour voir les données.
            <a href="https://vercel.com/dashboard" target="_blank" rel="noreferrer" className="underline ml-2">Ouvrir Vercel →</a>
          </div>
        )}

        {/* Compteurs */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-white/[0.04] border border-white/10 rounded-xl p-4">
            <p className="text-white/40 text-xs uppercase tracking-wider mb-1">Demandes reçues</p>
            <p className="text-3xl font-bold text-white">{demandes.length}</p>
          </div>
          <div className="bg-white/[0.04] border border-white/10 rounded-xl p-4">
            <p className="text-white/40 text-xs uppercase tracking-wider mb-1">Transporteurs inscrits</p>
            <p className="text-3xl font-bold text-white">{transporteurs.length}</p>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-16 text-white/40">Chargement...</div>
        ) : tab === 'demandes' ? (
          <div className="space-y-3">
            {demandes.length === 0 && dbReady && (
              <div className="text-center py-16 text-white/30">Aucune demande pour l'instant</div>
            )}
            {demandes.map(d => (
              <div key={d.id} className="bg-white/[0.04] border border-white/10 rounded-2xl p-5">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <p className="font-semibold text-white">{d.nom}</p>
                    <p className="text-white/40 text-xs">{formatDate(d.created_at)}</p>
                  </div>
                  <StatutBadge statut={d.statut} />
                </div>

                <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                  <div className="bg-white/[0.03] rounded-lg p-2">
                    <p className="text-white/40 text-xs">Téléphone</p>
                    <p className="text-white">{d.telephone}</p>
                  </div>
                  <div className="bg-white/[0.03] rounded-lg p-2">
                    <p className="text-white/40 text-xs">Type de besoin</p>
                    <p className="text-white capitalize">{d.type_besoin || '—'}</p>
                  </div>
                  <div className="bg-white/[0.03] rounded-lg p-2">
                    <p className="text-white/40 text-xs">Départ</p>
                    <p className="text-white">{d.depart || '—'}</p>
                  </div>
                  <div className="bg-white/[0.03] rounded-lg p-2">
                    <p className="text-white/40 text-xs">Arrivée</p>
                    <p className="text-white">{d.arrivee || '—'}</p>
                  </div>
                  {d.description && (
                    <div className="bg-white/[0.03] rounded-lg p-2 col-span-2">
                      <p className="text-white/40 text-xs">Ce qu'il faut transporter</p>
                      <p className="text-white">{d.description}</p>
                    </div>
                  )}
                  {d.date_souhaitee && (
                    <div className="bg-white/[0.03] rounded-lg p-2">
                      <p className="text-white/40 text-xs">Date souhaitée</p>
                      <p className="text-white">{d.date_souhaitee}</p>
                    </div>
                  )}
                  {d.type_vehicule && (
                    <div className="bg-white/[0.03] rounded-lg p-2">
                      <p className="text-white/40 text-xs">Véhicule</p>
                      <p className="text-white capitalize">{d.type_vehicule.replace('_', ' ')}</p>
                    </div>
                  )}
                </div>

                {d.message && (
                  <p className="text-white/50 text-sm italic mb-3">"{d.message}"</p>
                )}

                <div className="flex gap-2 flex-wrap">
                  <a
                    href={whatsappUrl(d.telephone, `Bonjour ${d.nom}, j'ai bien reçu votre demande JO'DRIVE (${d.type_besoin || 'transport'} de ${d.depart} vers ${d.arrivee}). Je reviens vers vous rapidement.`)}
                    target="_blank" rel="noreferrer"
                    className="flex-1 text-center bg-green-600 hover:bg-green-700 text-white text-sm font-medium py-2 px-3 rounded-xl transition-colors"
                  >
                    💬 WhatsApp
                  </a>
                  <select
                    value={d.statut}
                    onChange={e => updateStatut(d.id, 'demandes', e.target.value)}
                    className="bg-white/[0.06] border border-white/10 text-white text-sm rounded-xl px-3 py-2"
                  >
                    {(['nouveau', 'traite', 'annule'] as StatutDemande[]).map(s => (
                      <option key={s} value={s} className="bg-[#1a1a1a]">{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                    ))}
                  </select>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {transporteurs.length === 0 && dbReady && (
              <div className="text-center py-16 text-white/30">Aucun transporteur inscrit pour l'instant</div>
            )}
            {transporteurs.map(t => (
              <div key={t.id} className="bg-white/[0.04] border border-white/10 rounded-2xl p-5">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <p className="font-semibold text-white">{t.nom}</p>
                    <p className="text-white/40 text-xs">{formatDate(t.created_at)}</p>
                  </div>
                  <StatutBadge statut={t.statut} />
                </div>

                <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                  <div className="bg-white/[0.03] rounded-lg p-2">
                    <p className="text-white/40 text-xs">Téléphone</p>
                    <p className="text-white">{t.telephone}</p>
                  </div>
                  <div className="bg-white/[0.03] rounded-lg p-2">
                    <p className="text-white/40 text-xs">Commune</p>
                    <p className="text-white">{t.commune || '—'}</p>
                  </div>
                  <div className="bg-white/[0.03] rounded-lg p-2">
                    <p className="text-white/40 text-xs">Véhicule</p>
                    <p className="text-white capitalize">{t.type_vehicule?.replace('_', ' ') || '—'}</p>
                  </div>
                  <div className="bg-white/[0.03] rounded-lg p-2">
                    <p className="text-white/40 text-xs">Zone</p>
                    <p className="text-white">{t.zone_deplacement || '—'}</p>
                  </div>
                  {t.disponibilite && (
                    <div className="bg-white/[0.03] rounded-lg p-2">
                      <p className="text-white/40 text-xs">Disponibilité</p>
                      <p className="text-white">{t.disponibilite}</p>
                    </div>
                  )}
                  {t.services?.length > 0 && (
                    <div className="bg-white/[0.03] rounded-lg p-2">
                      <p className="text-white/40 text-xs">Services</p>
                      <p className="text-white">{t.services.join(', ')}</p>
                    </div>
                  )}
                </div>

                {t.message && (
                  <p className="text-white/50 text-sm italic mb-3">"{t.message}"</p>
                )}

                <div className="flex gap-2 flex-wrap">
                  <a
                    href={whatsappUrl(t.telephone, `Bonjour ${t.nom}, j'ai bien reçu votre inscription JO'DRIVE en tant que transporteur. Je reviens vers vous pour la suite.`)}
                    target="_blank" rel="noreferrer"
                    className="flex-1 text-center bg-green-600 hover:bg-green-700 text-white text-sm font-medium py-2 px-3 rounded-xl transition-colors"
                  >
                    💬 WhatsApp
                  </a>
                  <select
                    value={t.statut}
                    onChange={e => updateStatut(t.id, 'transporteurs', e.target.value)}
                    className="bg-white/[0.06] border border-white/10 text-white text-sm rounded-xl px-3 py-2"
                  >
                    {(['nouveau', 'contacte', 'valide', 'refuse'] as StatutTransporteur[]).map(s => (
                      <option key={s} value={s} className="bg-[#1a1a1a]">{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                    ))}
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
