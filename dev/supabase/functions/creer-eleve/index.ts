// Espace parent : créer le compte de l'élève, ou changer son mot de passe.
import { createClient } from 'npm:@supabase/supabase-js@2';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const reponse = (c: unknown, s = 200) =>
  new Response(JSON.stringify(c), { status: s, headers: { ...CORS, 'Content-Type': 'application/json' } });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  if (req.method !== 'POST') return reponse({ erreur: 'Méthode non autorisée.' }, 405);
  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const jeton = req.headers.get('Authorization')?.replace('Bearer ', '') ?? '';
  const { data: u, error } = await admin.auth.getUser(jeton);
  if (error || !u.user) return reponse({ erreur: 'Connexion requise.' }, 401);
  const parentId = u.user.id;

  // Un compte élève ne peut pas créer d'autres comptes
  const { data: estEleve } = await admin.from('eleves').select('id').eq('id', parentId).maybeSingle();
  if (estEleve) return reponse({ erreur: 'Réservé au parent.' }, 403);

  // deno-lint-ignore no-explicit-any
  let c: any;
  try { c = await req.json(); } catch { return reponse({ erreur: 'Requête invalide.' }, 400); }
  const mdp = String(c.motDePasse ?? '');
  if (mdp.length < 8) return reponse({ erreur: 'Le mot de passe doit faire au moins 8 caractères.' }, 400);

  if (c.action === 'mdp') {
    const { data: el } = await admin.from('eleves').select('id').eq('id', String(c.eleveId ?? '')).eq('parent_id', parentId).maybeSingle();
    if (!el) return reponse({ erreur: 'Élève introuvable.' }, 404);
    const { error: e2 } = await admin.auth.admin.updateUserById(el.id, { password: mdp });
    return e2 ? reponse({ erreur: 'Changement impossible.' }, 500) : reponse({ ok: true });
  }

  const prenom = String(c.prenom ?? '').trim().slice(0, 40);
  const email = String(c.email ?? '').trim().toLowerCase();
  const classe = ['5e', '4e', '3e'].includes(c.classe) ? c.classe : '3e';
  if (!prenom || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return reponse({ erreur: 'Prénom ou e-mail invalide.' }, 400);
  const { count } = await admin.from('eleves').select('id', { count: 'exact', head: true }).eq('parent_id', parentId);
  if ((count ?? 0) >= 4) return reponse({ erreur: 'Nombre maximum d\'élèves atteint.' }, 400);

  const { data: cree, error: e1 } = await admin.auth.admin.createUser({
    email, password: mdp, email_confirm: true, user_metadata: { role: 'eleve', prenom },
  });
  if (e1 || !cree.user) return reponse({ erreur: e1?.message?.includes('already') ? 'Cet e-mail a déjà un compte.' : 'Création impossible.' }, 400);
  const { error: e3 } = await admin.from('eleves').insert({ id: cree.user.id, parent_id: parentId, prenom, classe });
  if (e3) {
    await admin.auth.admin.deleteUser(cree.user.id);
    return reponse({ erreur: 'Création impossible.' }, 500);
  }
  return reponse({ ok: true, id: cree.user.id });
});
