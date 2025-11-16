
import { useEffect } from 'react'
import dataset from '../dataset.json'
import { useDataStore } from '../store/useDataStore'

export function useBootData() {
  const ready = useDataStore((s) => s.ready)
  const boot = useDataStore((s) => s.boot)

  useEffect(() => {
    if (!ready) {
      boot(dataset)
    }
  }, [ready, boot])

  return { loading: !ready }
}
