import React from "react"
import clsx from "clsx"
export default function Question({question, selectAnswer, endGame}) {
    console.log(question)
    return (
        <section className="question">
            <p aria-label="Question">{question.question}</p>
            <div className="answers" aria-label="Answer choices">
                {question.answers.map((answer, idx) => {
                    const classes = clsx({
                        answer: true, 
                        selected: idx === question.selectedIdx, 
                        valid: endGame && idx === question.correctAnswerIdx,
                        invalid: endGame && idx !== question.correctAnswerIdx,
                    })
                    return (
                        <button key={idx} 
                            className={classes}
                            aria-label={`Choice n°=${idx+1}`}
                            onClick={() => selectAnswer(question.id, idx)}>
                            {answer}
                        </button>
                    )})
                }
            </div>
        </section>
    )
}