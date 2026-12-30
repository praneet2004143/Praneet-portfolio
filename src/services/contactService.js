/**
 * Contact Service
 * Encapsulates API requests for message submission via Web3Forms.
 * Mirrors the services architecture in LMS Frontend (e.g. teamService.js).
 */
export async function submitContactMessage(formData) {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

  if (!accessKey) {
    return {
      success: false,
      message: 'Contact form is not configured. Please email directly at svtpraneet@gmail.com.',
    }
  }

  // Honeypot spam protection: silently reject if botcheck is filled
  if (formData.botcheck) {
    return { success: true }
  }

  const payload = {
    access_key: accessKey,
    subject: formData.subject?.trim()
      ? `${formData.subject.trim()} — from ${formData.name.trim()}`
      : `New Portfolio Message from ${formData.name.trim()}`,
    from_name: 'Portfolio Contact Form',
    replyto: formData.email.trim(),
    name: formData.name.trim(),
    email: formData.email.trim(),
    message: formData.message.trim(),
    botcheck: '',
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
