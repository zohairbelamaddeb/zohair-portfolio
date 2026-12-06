import { createContext, useContext } from 'react'
export const LangContext = createContext('fr')
export const useLang = () => useContext(LangContext)
