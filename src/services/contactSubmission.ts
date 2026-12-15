type ContactMessage = {
  name: string
  email: string
  subject: string
  message: string
  website: string
}

type ContactReply = {
  type: 'contact-sheet-result'
  requestId: string
  ok: boolean
  message?: string
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isContactReply(value: unknown): value is ContactReply {
  return (
    isRecord(value) &&
    value.type === 'contact-sheet-result' &&
    typeof value.requestId === 'string' &&
    typeof value.ok === 'boolean' &&
    (value.message === undefined || typeof value.message === 'string')
  )
}

export async function submitContactMessage(message: ContactMessage): Promise<void> {
  const configuredUrl = import.meta.env.VITE_GOOGLE_SHEETS_WEB_APP_URL?.trim()
  if (!configuredUrl) {
    throw new Error(
      'This form is not connected to the message sheet yet. Please use the direct email link.',
    )
  }

  let endpoint: URL
  try {
    endpoint = new URL(configuredUrl)
  } catch {
    throw new Error('The message form is misconfigured. Please use the direct email link.')
  }

  if (
    endpoint.protocol !== 'https:' ||
    endpoint.hostname !== 'script.google.com' ||
    !/^\/macros\/s\/[^/]+\/exec$/.test(endpoint.pathname)
  ) {
    throw new Error('The message form is misconfigured. Please use the direct email link.')
  }

  const requestId = crypto.randomUUID()
  const frame = document.createElement('iframe')
  frame.name = `contact-sheet-${requestId}`
  frame.title = 'Contact form submission result'
  frame.setAttribute('aria-hidden', 'true')
  frame.style.cssText =
    'position:fixed;width:1px;height:1px;left:-10px;bottom:0;border:0;opacity:0;pointer-events:none'

  const form = document.createElement('form')
  form.method = 'POST'
  form.action = endpoint.href
  form.target = frame.name
  form.acceptCharset = 'UTF-8'
  form.hidden = true

  Object.entries({ ...message, requestId }).forEach(([name, value]) => {
    const input = document.createElement('input')
    input.type = 'hidden'
    input.name = name
    input.value = value
    form.append(input)
  })

  return new Promise<void>((resolve, reject) => {
    if (!document.body) {
      reject(new Error('Could not send your message. Please try again or email me directly.'))
      return
    }

    let settled = false
    let timeoutId = 0

    const cleanup = () => {
      window.clearTimeout(timeoutId)
      window.removeEventListener('message', handleMessage)
      form.remove()
      frame.remove()
    }

    const finish = (callback: () => void) => {
      if (settled) return
      settled = true
      cleanup()
      callback()
    }

    const handleMessage = (event: MessageEvent<unknown>) => {
      if (event.source !== frame.contentWindow || !isContactReply(event.data)) return
      if (event.data.requestId !== requestId) return

      if (event.data.ok) {
        finish(resolve)
      } else {
        const errorMessage =
          event.data.message ||
          'Could not save your message. Please try again or email me directly.'
        finish(() => reject(new Error(errorMessage)))
      }
    }

    window.addEventListener('message', handleMessage)
    timeoutId = window.setTimeout(() => {
      finish(() =>
        reject(
          new Error('Saving took too long. Please try again or email me directly.'),
        ),
      )
    }, 30000)

    document.body.append(frame, form)

    try {
      form.submit()
    } catch {
      finish(() =>
        reject(
          new Error('Could not send your message. Please try again or email me directly.'),
        ),
      )
    }
  })
}
