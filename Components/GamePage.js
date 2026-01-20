import React from "react"
import { decode } from "html-entities"
import Question from "/Components/Question"

export default function GamePage() {
    const [questions, setQuestions] = React.useState([])
    const [endGame, setEndGame] = React.useState(false)

    // 1. Centralized Data Fetching
    async function fetchQuestions() {
        try {
            const res = await fetch("https://opentdb.com/api.php?amount=5&category=21")
            const data = await res.json()
            
            if (data.response_code === 0) {
                setQuestions(formatQuestions(data.results))
            }
        } catch (error) {
            console.error("Failed to load questions", error)
        }
} 

 // 2. Extracted Formatting Logic
    function formatQuestions(rawQuestions) {
        return rawQuestions.map((q, id) => {
            const answers = [...q.incorrect_answers]
            const correctIdx = Math.floor(Math.random() * 4)
            answers.splice(correctIdx, 0, q.correct_answer) // Insert correct answer at random spot

            return {
                id,
                question: decode(q.question),
                answers: answers.map(a => decode(a)),
                correctAnswerIdx: correctIdx,
                selectedIdx: null
            }
        })
    }
    
    React.useEffect(() => { fetchQuestions() }, [])

    // 3. Simple State Handlers
    const selectAnswer = (id, idx) => {
        setQuestions(prev => prev.map(q => q.id === id ? { ...q, selectedIdx: idx } : q))
    }

    const restartGame = () => {
        setEndGame(false)
        fetchQuestions()
    }
    
    // 4. Derived State (Values calculated from questions)
    const isAllAnswered = questions.length > 0 && questions.every(q => q.selectedIdx !== null)
    const score = questions.filter(q => q.selectedIdx === q.correctAnswerIdx).length

    return (
        <main className="game-page">
            {questions.map(q => (
                <Question key={q.id} question={q} selectAnswer={selectAnswer} endGame={endGame} />
            ))}

            <footer>
                {!endGame ? (
                    isAllAnswered && <button onClick={() => setEndGame(true)}>Check answers</button>
                ) : (
                    <div className="score-container">
                        <span>You scored {score}/{questions.length} correct answers</span>
                        <button onClick={restartGame}>Play again</button>
                    </div>
                )}
            </footer>
        </main>
    )
}