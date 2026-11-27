import * as React from 'react'

const subscribe = () => () => {}

export function useIsMounted() {
    return React.useSyncExternalStore(
        subscribe,
        () => true,
        () => false
    )
}
