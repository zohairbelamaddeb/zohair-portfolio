import { createContext, useContext } from 'react'

// Langue courante du site ('fr' ou 'en'), accessible dans tous les composants avec useLang().
export const LangContext = createContext('fr')
export const useLang = () => useContext(LangContext)
