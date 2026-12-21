import { useSlidingIndicator } from './useSlidingIndicator'
import { translations, type Language } from './i18n'
import type { MapDisplayMode } from './mapDisplay'

const modeLabels = (language: Language): Record<MapDisplayMode, string> => {
  const t = translations[language]
  return { routes: t.route, points: t.cityMapPoints, heatmap: t.cityHeatmap }
}

export function MapDisplaySwitch({ display, modes, onChange, language }: {
  display: MapDisplayMode
  modes: readonly MapDisplayMode[]
  onChange: (mode: MapDisplayMode) => void
  language: Language
}) {
  const indicator = useSlidingIndicator<HTMLDivElement>(display)
  const t = translations[language]
  const labels = modeLabels(language)
  return <div ref={indicator} className="report-switch sliding-indicator city-layer-switch" role="group" aria-label={t.mapDisplay}>
    {modes.map(mode => <button key={mode} type="button" aria-pressed={display === mode} onClick={() => onChange(mode)}>{labels[mode]}</button>)}
  </div>
}

export default MapDisplaySwitch