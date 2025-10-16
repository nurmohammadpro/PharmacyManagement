import { useEffect, useState } from "react"

export const useTheme  = () => {

    const [isDark,setIsDark] = useState(false)

    useEffect(()=> {
        const savedTheme = localStorage.getItem("theme")
        const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches
        const enableDarkMode = savedTheme === "dark" || (!savedTheme && systemDark)

        setIsDark(enableDarkMode)
        document.documentElement.classList.toggle("dark", enableDarkMode)

    }, [])

    const toggleTheme = ()=> {
        const newDarkTheme = !isDark
        setIsDark(newDarkTheme)
        document.documentElement.classList.toggle("dark", newDarkTheme)
        localStorage.setItem("theme", newDarkTheme? "dark": "light")
    }

    return {isDark, toggleTheme}
}