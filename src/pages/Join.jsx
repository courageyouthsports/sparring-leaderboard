import { useState } from 'react';
import { rpc, supabase } from '../lib/supabase.js';
import { ErrorNote, Field } from '../components/ui.jsx';

export default function Join({ onJoined, session }) {
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  async function join(e) {
    e.preventDefault();
    setBusy(true); setError(null);
    try { await rpc('join_org', { p_code: code, p_display_name: name }); onJoined(); }
    catch (err) { setError(err.message); setBusy(false); }
  }

  return (
    <main className="narrow">
      <h1>Join the league</h1>
      <p className="lede">Any ATA student in Indiana can join, whatever school they train at. Enter the league code from your instructor or a teammate. You only need to do this once.</p>
      <form onSubmit={join} className="stack">
        <Field label="Your name" hint="Shown to the league’s admins, e.g. “Jamie Smith (Ava’s mom)”.">
          <input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
        </Field>
        <Field label="League code">
          <input required value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} maxLength={6}
            autoCapitalize="characters" className="code-input" />
        </Field>
        <button className="primary" disabled={busy}>{busy ? 'Joining…' : 'Join'}</button>
      </form>
      <ErrorNote error={error} />
      <p className="muted small">Signed in as {session.user.email}. <button className="link" onClick={() => supabase.auth.signOut()}>Sign out</button></p>
    </main>
  );
}
