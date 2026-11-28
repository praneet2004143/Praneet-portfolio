/**
 * Contact Service
 * Encapsulates API requests for message submission via Web3Forms.
 * Mirrors the services architecture in LMS Frontend (e.g. teamService.js).
 */
export async function submitContactMessage(formData) {
  const accessKey =
    import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ||
    '48be99e4-20ee-4cd7-9299-e43fea290a15'

  const payload = {
    access_key: accessKey,
    subject: `New Portfolio Message from ${formData.name}`,
    from_name: formData.name,
    replyto: formData.email,
    name: formData.name,
    email: formData.email,
    message: formData.message,
    botcheck: formData.botcheck || '',
  }

  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  })

  const data = await response.json()
  return data
}
