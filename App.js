import React from "react"
import HomePage from "/Components/HomePage"
import GamePage from "/Components/GamePage"
import { useState } from "react"

export default function App(){
      const [gameStarted, setGameStarted] = useState(false)
      
      function startQuiz(){
        setGameStarted(true)
      }
    return (
       
        <>
          {!gameStarted && <HomePage startQuiz={startQuiz} /> }
          {gameStarted > 0 && <GamePage />}
        </>
    )
}