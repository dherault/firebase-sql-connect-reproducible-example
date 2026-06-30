import { initializeApp } from 'firebase/app'
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect'
import { connectorConfig } from '@dataconnect/generated'

// Minimal config — enough to reach the local Data Connect emulator.
// Swap in your real Firebase project config to target a deployed service.
const firebaseConfig = {
  projectId: 'fir-sql-connect-example',
}

export const app = initializeApp(firebaseConfig)

export const dataConnect = getDataConnect(connectorConfig)

// Point the SDK at the local Data Connect emulator while developing.
if (import.meta.env.DEV) {
  connectDataConnectEmulator(dataConnect, '127.0.0.1', 9399)
}
