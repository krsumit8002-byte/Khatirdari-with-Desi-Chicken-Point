import { useState, type FormEvent } from 'react'

const businessWhatsApp = '918210124546'

export default function FeedbackForm() {
  const [name, setName] = useState('')
  const [rating, setRating] = useState('')
  const [message, setMessage] = useState('')
  const [whatsAppUrl, setWhatsAppUrl] = useState('')
  const [error, setError] = useState('')

  function prepareFeedback(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!name.trim() || !rating || message.trim().length < 10) {
      setError('Enter your name, select a rating, and write at least 10 characters of feedback.')
      setWhatsAppUrl('')
      return
    }
    const feedback = [
      'Desi Chicken Point — Customer Feedback',
      `Name: ${name.trim()}`,
      `Rating: ${rating} out of 5`,
      `Feedback: ${message.trim()}`,
    ].join('\n')
    setError('')
    setWhatsAppUrl(`https://wa.me/${businessWhatsApp}?text=${encodeURIComponent(feedback)}`)
  }

  return (
    <form className="feedback-form" onSubmit={prepareFeedback}>
      <label>Name<input required autoComplete="name" value={name} onChange={event => { setName(event.target.value); setWhatsAppUrl('') }} /></label>
      <label>Rating
        <select required value={rating} onChange={event => { setRating(event.target.value); setWhatsAppUrl('') }}>
          <option value="">Select a rating</option>
          <option value="5">5 — Excellent</option>
          <option value="4">4 — Very Good</option>
          <option value="3">3 — Good</option>
          <option value="2">2 — Fair</option>
          <option value="1">1 — Poor</option>
        </select>
      </label>
      <label>Your feedback<textarea required minLength={10} rows={4} value={message} onChange={event => { setMessage(event.target.value); setWhatsAppUrl('') }} /></label>
      {error && <p className="feedback-message feedback-error" role="alert">{error}</p>}
      {whatsAppUrl ? <div className="feedback-ready" role="status">
        <p>Your feedback is ready. Continue to WhatsApp, review it, and press Send. It has not been sent yet.</p>
        <a className="button button-olive" href={whatsAppUrl} target="_blank" rel="noreferrer">Review and Send on WhatsApp</a>
      </div> : <button className="button button-olive feedback-submit" type="submit">Prepare Feedback for WhatsApp</button>}
      <p className="feedback-note">Feedback is sent to the business only if you choose Send in WhatsApp.</p>
    </form>
  )
}
