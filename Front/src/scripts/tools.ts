import { useCallback, useState } from "react"


function useForceUpdate() {
  const [, setState] = useState(true)
  const forceUpdate = useCallback(() => {
    setState(s => !s)
  }, [])

  return forceUpdate
}

export {
  useForceUpdate
}