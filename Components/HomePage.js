import React from "react"

export default function HomePage({startQuiz}){
    return (
        <main className="home-page">
            <h1>Quizzical</h1>
            <p>Test your knowledge with five fun trivia questions!</p>
            <button onClick={startQuiz}>Start quiz</button>
        </main>
    )
}