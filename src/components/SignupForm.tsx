'use client'

import { useState } from 'react'

type SignupFormProps = {
  eventId: number
}

export default function SignupForm({ eventId }: SignupFormProps) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')

    const form = new FormData(e.currentTarget)

    const res = await fetch('/api/signups', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: form.get('name'),
        email: form.get('email'),
        age: Number(form.get('age')),
        event: eventId,
      }),
    })

    if (res.ok) {
      setStatus('success')
    } else {
      const data = await res.json()
      setErrorMessage(data.errors?.[0]?.message ?? 'Noe gikk galt. Prøv igjen.')
      setStatus('error')
    }
  }

  if (status === 'success') {
    return <p role="status">Takk! Du er nå påmeldt filmkvelden.</p>
  }

  return (
    <form onSubmit={handleSubmit} className="signup-form">
      <h2>Meld deg på</h2>

      <label htmlFor="name">Navn</label>
      <input id="name" name="name" required />

      <label htmlFor="email">E-post</label>
      <input id="email" name="email" type="email" required />

      <label htmlFor="age">Alder</label>
      <input id="age" name="age" type="number" min="0" required />

      {status === 'error' && <p role="alert">{errorMessage}</p>}

      <button type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sender...' : 'Meld meg på'}
      </button>
    </form>
  )
}
