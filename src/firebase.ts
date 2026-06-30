import { initializeApp } from 'firebase/app'
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect'
import { connectorConfig } from '@dataconnect/generated'

// Minimal config — enough to reach the local Data Connect emulator.
// Swap in your real Firebase project config to target a deployed service.
const firebaseConfig = {
  apiKey: "AIzaSyA38I8InQmeaX7lBpV0-hYYob_I-S0aTkw",
  authDomain: "fir-sql-connect-example.firebaseapp.com",
  projectId: "fir-sql-connect-example",
  storageBucket: "fir-sql-connect-example.firebasestorage.app",
  messagingSenderId: "60070492751",
  appId: "1:60070492751:web:0c1a70097bd2b4e849483a",
  measurementId: "G-1L5Y2KRDDB"
}

export const app = initializeApp(firebaseConfig)

export const dataConnect = getDataConnect(connectorConfig)

// Point the SDK at the local Data Connect emulator while developing.
if (import.meta.env.DEV) {
  connectDataConnectEmulator(dataConnect, '127.0.0.1', 9399)
}
