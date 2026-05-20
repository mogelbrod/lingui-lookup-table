import { i18n } from '@lingui/core'
import { Trans } from '@lingui/react/macro'
import { t } from '@lingui/core/macro'
import { I18nProvider as LinguiProvider, Trans as RTrans } from '@lingui/react'
import React, {
  type JSX,
  useEffect,
  useState,
} from 'react'
import { createRoot } from 'react-dom/client'

const app = document.getElementById('app')!

createRoot(app).render(<App />)

interface Params {
  values: Record<string, string | number>
  components: Record<string, JSX.Element>
}

function App() {
  const [loading, setLoading] = React.useState(true)
  const [locale, setLocale] = useState('en')

  useEffect(() => {
    setLoading(true)
    import(`./locale/${locale}.po`).then(({ messages }) => {
      i18n.load(locale, messages)
      i18n.activate(locale)
      setLoading(false)
    })
  }, [locale])

  if (loading) {
    return <div>Loading...</div>
  }

  return (
    <LinguiProvider i18n={i18n}>
      <div key={locale} style={{ padding: '20px' }}>
        <select value={locale} onChange={(e) => setLocale(e.target.value)}>
          <option value="en">English</option>
          <option value="pseudo">PseudoLocale</option>
        </select>
        <div
          style={{
            display: 'flex',
            gap: '1em',
            margin: '1em 0',
          }}
        >
          <Trans id="test">Link <a _t="a" href="https://example.com">Test</a></Trans>
        </div>
      </div>
    </LinguiProvider>
  )
}