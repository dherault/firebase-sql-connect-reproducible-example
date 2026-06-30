import { type DataConnectError, type QueryRef, subscribe } from 'firebase/data-connect'
import { useEffect, useState } from 'react'

function useDatabaseSubscribe<Data, Variables>(queryRef: QueryRef<Data, Variables>, enabled = true) {
  const [loading, setLoading] = useState(enabled)
  const [data, setData] = useState<Data | null>(null)
  const [error, setError] = useState<DataConnectError | null>(null)

  useEffect(() => {
    if (!enabled) return

    return subscribe(
      queryRef,
      next => {
        setData(next.data)
        setLoading(false)
      },
      error => {
        if (import.meta.env.DEV) console.error('Subscribe error code', error?.code)

        setError(error ?? null)
        setLoading(false)
      },
    )
  }, [
    enabled,
    queryRef,
  ])

  return {
    data,
    loading,
    error,
  }
}

export default useDatabaseSubscribe
