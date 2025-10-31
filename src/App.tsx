import { useState, useEffect } from 'react'
import { TOTP } from 'otpauth'
import './App.css'

function App() {
  const [currentCode, setCurrentCode] = useState<string>('------')
  const [nextCode, setNextCode] = useState<string>('------')
  const [timeRemaining, setTimeRemaining] = useState<number>(30)
  const [error, setError] = useState<string>('')
  const [copied, setCopied] = useState<boolean>(false)

  useEffect(() => {
    // Get secret from URL parameter
    const params = new URLSearchParams(window.location.search)
    const secret = params.get('secret')

    if (!secret) {
      setError('No secret provided. Add ?secret=YOUR_SECRET to the URL')
      return
    }

    try {
      // Create TOTP instance
      const totp = new TOTP({
        secret: secret,
        algorithm: 'SHA1',
        digits: 6,
        period: 30,
      })

      // Update codes and timer
      const updateCodes = () => {
        const now = Date.now()

        // Generate current code
        const current = totp.generate()
        setCurrentCode(formatCode(current))

        // Generate next code (30 seconds ahead)
        const next = totp.generate({ timestamp: now + 30000 })
        setNextCode(formatCode(next))

        // Calculate time remaining
        const remaining = 30 - Math.floor((now / 1000) % 30)
        setTimeRemaining(remaining)
      }

      // Initial update
      updateCodes()

      // Update every second
      const interval = setInterval(updateCodes, 1000)

      return () => clearInterval(interval)
    } catch (err) {
      setError('Invalid secret. Please provide a valid base32 secret.')
    }
  }, [])

  const formatCode = (code: string): string => {
    // Format as "123 456" for better readability
    return code.slice(0, 3) + ' ' + code.slice(3)
  }

  const copyCode = async () => {
    // Copy code without spaces
    const codeWithoutSpaces = currentCode.replace(/\s/g, '')
    await navigator.clipboard.writeText(codeWithoutSpaces)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (error) {
    return (
      <div className="container">
        <div className="error">{error}</div>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="code-box">
        <div className="label">Current Code</div>
        <div className="code">{currentCode}</div>
        <div className="timer">Expires in: {timeRemaining}s</div>
        <button onClick={copyCode} className="copy-button">
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>

      <div className="code-box">
        <div className="label">Next Code</div>
        <div className="code">{nextCode}</div>
      </div>
    </div>
  )
}

export default App
