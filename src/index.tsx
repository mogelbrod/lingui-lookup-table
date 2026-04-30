import { i18n } from '@lingui/core'
import { t } from '@lingui/core/macro'
import { I18nProvider as LinguiProvider, Trans as RTrans } from '@lingui/react'
import React, {
  type JSX,
  type ReactNode,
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

  const props: Params = {
    values: {
      value: Math.random().toFixed(4).slice(4),
    },
    components: {
      strong: <strong style={{ color: 'green' }} />,
    },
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
              <th>key</th>
              <th>result</th>
            </tr>
          </thead>
          <tbody>
            {(['1', '2', '3'] as const).map((k) => {
              return (
                <tr key={k}>
                  <td>{k}</td>
                  <td>{tTable[k]?.(props)}</td>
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
  2: (p) => <RTrans id="table.2" {...p} message="table JSX <strong>{value}</strong>." />,
  /*
    FIXME: the `...p` spread causes babel-plugin-extract-messages to throw on this node:
    Node {
      type: 'SpreadElement',
      argument: Node { type: 'Identifier', name: 'p' },
    }
    Cannot process file ./src/index.tsx ./src/index.tsx: Cannot read properties of undefined (reading 'name')
    TypeError: ./src/index.tsx: Cannot read properties of undefined (reading 'name')
        at ./node_modules/@lingui/babel-plugin-extract-messages/dist/index.mjs:91:22
  */
  3: (p) => i18n.t({ ...p, id: 'table.3', message: 'i18n.t with {value}' }),
} as const satisfies Record<
  string,
  (params: Params) => ReactNode
>
