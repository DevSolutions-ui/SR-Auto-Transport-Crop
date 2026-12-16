(() => {
  const menuButton = document.querySelector('.menu-toggle')
  const navigation = document.querySelector('#primary-navigation')

  if (menuButton && navigation) {
    const closeMenu = () => {
      navigation.classList.remove('nav-open')
      menuButton.setAttribute('aria-expanded', 'false')
      menuButton.setAttribute('aria-label', 'Open navigation')
      menuButton.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>'
    }

    menuButton.addEventListener('click', () => {
      const isOpen = navigation.classList.toggle('nav-open')
      menuButton.setAttribute('aria-expanded', String(isOpen))
      menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation')
      menuButton.innerHTML = isOpen
        ? '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 6-12 12M6 6l12 12"/></svg>'
        : '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>'
    })

    navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu))
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu()
    })
  }

  const revealTargets = document.querySelectorAll('[data-reveal], [data-text-motion]')
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const showTarget = (target) => {
    target.classList.remove('is-reveal-pending', 'is-text-pending')
    target.classList.add(target.hasAttribute('data-text-motion') ? 'is-text-visible' : 'is-visible')
  }

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealTargets.forEach(showTarget)
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        showTarget(entry.target)
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.12 })

    revealTargets.forEach((target) => {
      const bounds = target.getBoundingClientRect()
      if (bounds.top < window.innerHeight && bounds.bottom > 0) {
        showTarget(target)
      } else {
        target.classList.add(target.hasAttribute('data-text-motion') ? 'is-text-pending' : 'is-reveal-pending')
        observer.observe(target)
      }
    })
  }

  const heroImage = document.querySelector('.hero-image')
  if (heroImage && !reduceMotion) {
    let ticking = false
    const updateParallax = () => {
      const shift = Math.min(window.scrollY, 900) * 0.18
      heroImage.style.setProperty('--hero-shift', `${shift}px`)
      ticking = false
    }
    window.addEventListener('scroll', () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(updateParallax)
    }, { passive: true })
  }

  const yearTarget = document.querySelector('#current-year')
  if (yearTarget) yearTarget.textContent = String(new Date().getFullYear())

  const chatPanel = document.querySelector('.chat-panel')
  const chatButton = document.querySelector('.chat-float')
  const closeButton = document.querySelector('.chat-close')
  const chatForm = document.querySelector('.chat-form')
  const chatInput = document.querySelector('#chat-message')
  const messageList = document.querySelector('.chat-messages')
  const quickReplies = document.querySelector('.quick-replies')

  const answerFor = (message) => {
    const query = message.toLowerCase()
    if (query.includes('quote') || query.includes('price') || query.includes('cost')) {
      return 'Happy to help with a quote. Share your pickup and delivery locations, cargo or vehicle details, and preferred date in our quote form.'
    }
    if (query.includes('haul') || query.includes('service') || query.includes('cargo') || query.includes('vehicle')) {
      return 'We handle general freight and motor vehicle transport. SR Auto Transport Corp is also HazMat authorized—please call us to confirm requirements for a specific load.'
    }
    if (query.includes('call') || query.includes('phone') || query.includes('human') || query.includes('team')) {
      return 'You can reach Steven directly at (731) 733-3446. Tap the call button and your phone will open the dialer.'
    }
    if (query.includes('where') || query.includes('location') || query.includes('address')) {
      return 'We’re based at 806 E White Oak St, Decaturville, TN 38329.'
    }
    if (query.includes('hazmat') || query.includes('haz mat')) {
      return 'We’re HazMat authorized. Please call (731) 733-3446 to confirm whether your specific cargo and shipment requirements are a fit.'
    }
    return 'Thanks for reaching out. We handle general freight and motor vehicle transport from Decaturville, Tennessee. Call (731) 733-3446 or use the quote form and we’ll follow up.'
  }

  const sendMessage = (text) => {
    const cleaned = text.trim()
    if (!cleaned || !messageList) return
    const visitorMessage = document.createElement('p')
    visitorMessage.className = 'chat-message chat-message-visitor'
    visitorMessage.textContent = cleaned
    const botMessage = document.createElement('p')
    botMessage.className = 'chat-message chat-message-bot'
    botMessage.textContent = answerFor(cleaned)
    messageList.append(visitorMessage, botMessage)
    messageList.scrollTop = messageList.scrollHeight
    if (chatInput) chatInput.value = ''
    const sendButton = chatForm?.querySelector('button[type="submit"]')
    if (sendButton) sendButton.disabled = true
    if (quickReplies) quickReplies.hidden = true
  }

  const setChatOpen = (isOpen) => {
    if (!chatPanel || !chatButton) return
    chatPanel.hidden = !isOpen
    chatButton.classList.toggle('is-open', isOpen)
    chatButton.setAttribute('aria-expanded', String(isOpen))
    chatButton.setAttribute('aria-label', isOpen ? 'Close chat assistant' : 'Open chat assistant')
    chatButton.innerHTML = isOpen
      ? '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 6-12 12M6 6l12 12"/></svg>'
      : '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"/></svg>'
    if (isOpen) chatInput?.focus()
  }

  chatButton?.addEventListener('click', () => setChatOpen(chatPanel?.hidden ?? true))
  closeButton?.addEventListener('click', () => setChatOpen(false))
  chatForm?.addEventListener('submit', (event) => {
    event.preventDefault()
    sendMessage(chatInput?.value ?? '')
  })
  chatInput?.addEventListener('input', () => {
    const sendButton = chatForm?.querySelector('button[type="submit"]')
    if (sendButton) sendButton.disabled = !chatInput.value.trim()
  })
  quickReplies?.querySelectorAll('button').forEach((button) => {
    button.addEventListener('click', () => sendMessage(button.textContent ?? ''))
  })

  const quoteForm = document.querySelector('#quote-form')
  const quoteStatus = document.querySelector('#quote-status')
  quoteForm?.addEventListener('submit', (event) => {
    event.preventDefault()
    if (!quoteForm.reportValidity()) return

    const data = new FormData(quoteForm)
    const subject = `Freight quote request — ${data.get('service')}`
    const body = [
      'Hello SR Auto Transport,',
      '',
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Service: ${data.get('service')}`,
      `Pickup: ${data.get('pickup')}`,
      `Delivery: ${data.get('delivery')}`,
      `Shipment details: ${data.get('details')}`,
      `Preferred pickup date: ${data.get('date') || 'Not specified'}`,
    ].join('\n')
    const emailLink = document.createElement('a')
    emailLink.className = 'button button-orange'
    emailLink.href = `mailto:srautotransport1@yahoo.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    emailLink.textContent = 'Open email draft'
    if (quoteStatus) {
      quoteStatus.replaceChildren()
      const heading = document.createElement('strong')
      heading.textContent = 'Your quote draft is ready.'
      const note = document.createElement('span')
      note.textContent = 'The site does not save your request. Open the email draft and send it from your email app.'
      quoteStatus.append(heading, note, emailLink)
      quoteStatus.hidden = false
      quoteStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  })
})()