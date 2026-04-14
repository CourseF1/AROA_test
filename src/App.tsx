import { useState } from 'react'
import './App.css'

type TabId = 'analysis' | 'batch'
type DataSource = 'web' | 'bloomberg'

function App() {
  const [activeTab, setActiveTab] = useState<TabId>('analysis')
  const [entity, setEntity] = useState('')
  const [source, setSource] = useState<DataSource>('web')

  const handleSearch = () => {
    // 향후 API 연동 시 여기서 조회
    console.info({ entity, source })
  }

  return (
    <div className="aroa">
      <header className="aroa__header">
        <div className="aroa__brand">
          <h1 className="aroa__title">AROA</h1>
          <p className="aroa__subtitle">
            Advanced Reference Obligation Analytics
          </p>
        </div>
        <nav className="aroa__tabs" aria-label="주요 메뉴">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'analysis'}
            className={`aroa__tab ${activeTab === 'analysis' ? 'aroa__tab--active' : ''}`}
            onClick={() => setActiveTab('analysis')}
          >
            분석
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'batch'}
            className={`aroa__tab ${activeTab === 'batch' ? 'aroa__tab--active' : ''}`}
            onClick={() => setActiveTab('batch')}
          >
            배치
          </button>
        </nav>
      </header>

      <main className="aroa__main">
        {activeTab === 'analysis' && (
          <section
            className="aroa__panel"
            aria-labelledby="analysis-heading"
          >
            <h2 id="analysis-heading" className="aroa__panel-title">
              준거기업 분석
            </h2>
            <div className="aroa__toolbar">
              <label className="aroa__field">
                <span className="aroa__label">준거기업</span>
                <input
                  type="text"
                  className="aroa__input"
                  placeholder="예: Entity Name 또는 식별자"
                  value={entity}
                  onChange={(e) => setEntity(e.target.value)}
                  autoComplete="off"
                />
              </label>

              <fieldset className="aroa__radios">
                <legend className="aroa__label aroa__label--fieldset">데이터 소스</legend>
                <div className="aroa__radio-row">
                  <label className="aroa__radio">
                    <input
                      type="radio"
                      name="source"
                      checked={source === 'web'}
                      onChange={() => setSource('web')}
                    />
                    <span>WEB</span>
                  </label>
                  <label className="aroa__radio">
                    <input
                      type="radio"
                      name="source"
                      checked={source === 'bloomberg'}
                      onChange={() => setSource('bloomberg')}
                    />
                    <span>Bloomberg</span>
                  </label>
                </div>
              </fieldset>

              <button
                type="button"
                className="aroa__btn"
                onClick={handleSearch}
              >
                조회
              </button>
            </div>
          </section>
        )}

        {activeTab === 'batch' && (
          <section
            className="aroa__panel aroa__panel--batch"
            aria-labelledby="batch-heading"
          >
            <h2 id="batch-heading" className="aroa__panel-title visually-hidden">
              백데이터 배치
            </h2>
            <div className="aroa__batch-empty" aria-hidden />
          </section>
        )}
      </main>

      <footer className="aroa__footer">
        <span className="aroa__footer-meta">CDS · Reference Obligation</span>
      </footer>
    </div>
  )
}

export default App
