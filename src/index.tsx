import { i18n } from '@lingui/core'
import { t } from '@lingui/core/macro'
import { I18nProvider as LinguiProvider } from '@lingui/react'
import { Trans } from '@lingui/react/macro'
import React, { type ReactNode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'

const app = document.getElementById('app')!

createRoot(app).render(<App />)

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

  const props = {
    value: Math.random().toFixed(4).slice(4),
    Jsx: 'strong' as React.ElementType, // FIXME: No way to pass props?
    Element: <strong className="attr" />, // FIXME: Not possible to consume by <Trans> macro
  }

  return (
    <LinguiProvider i18n={i18n}>
      <div key={locale} style={{ padding: '20px' }}>
        <select value={locale} onChange={(e) => setLocale(e.target.value)}>
          <option value="en">English</option>
          <option value="pseudo">PseudoLocale</option>
        </select>
        <table
          style={{
            margin: '1em 0',
            padding: '1em',
            borderSpacing: '10px',
            fontFamily: 'sans-serif',
            textAlign: 'left',
          }}
        >
          <thead>
            <tr>
              <th>Key</th>
              <th>tTable</th>
              <th>tSwitch</th>
              <th>TLookup</th>
            </tr>
          </thead>
          <tbody>
            {(['1', '2', '3'] as const).map((k) => {
              return (
                <tr key={k}>
                  <td>{k}</td>
                  <td>{tTable[k]?.(props)}</td>
                  <td>{tSwitch(k, props.value, props.Jsx)}</td>
                  <td>
                    <TLookup id={k} {...props} />
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </LinguiProvider>
  )
}

const tTable = {
  1: () => t({ id: 'table.1', message: `t() macro` }),
  2: ({ value, Jsx }) => (
    <Trans id="table.2">
      table JSX <Jsx>{value}</Jsx>.
    </Trans>
  ),
  3: (values) => i18n._({ id: 'table.3', message: `i18n._t {value}.`, values }),
} as const satisfies Record<
  string,
  (params: { value: ReactNode; Jsx: any }) => ReactNode
>

function TLookup(props: {
  id: '1' | '2' | '3'
  value: ReactNode
  Jsx: React.ElementType
}) {
  const { value, Jsx } = props

  switch (props.id) {
    case '1':
      return t({ id: 'comp.1', message: `t() macro` })
    case '2':
      return (
        <Trans id="comp.2">
          comp JSX <Jsx>{value}</Jsx>.
        </Trans>
      )
    case '3':
      return t({ id: 'comp.3', message: `i18n._t ${value}.` })
  }
}

function tSwitch(key: '1' | '2' | '3', value: ReactNode, Jsx: any) {
  const values = { value }
  switch (key) {
    case '1':
      return t({ id: 'switch.1', message: `t() macro` })
    case '2':
      return (
        <Trans id="switch.2">
          switch JSX <Jsx>{value}</Jsx>.
        </Trans>
      )
    case '3':
      return i18n._({ id: 'switch.3', message: `i18n._t {value}.`, values })
  }
}
