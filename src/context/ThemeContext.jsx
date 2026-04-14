import { createContext, useState } from 'react'

// 1. Context オブジェクトを作成する
export const ThemeContext = createContext()

// 2. Provider: theme の状態を管理し、ツリー全体に提供する
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light')

  function toggleTheme() {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={theme}>
        {children}
      </div>
    </ThemeContext.Provider>
  )
}
