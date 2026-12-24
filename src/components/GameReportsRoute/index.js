import {useLocation} from 'react-router-dom'
import Header from '../Header'
import './index.css'

const GameReportsRoute = () => {
  const location = useLocation()
  const {questions = [], ttlQns = 0} = location.state || {}

  const getUnattemptedQuestions = () =>
    questions.filter(
      question => question.slctOptId == null || question.slctOptId === '',
    )

  const getCorrectAnswersCount = () =>
    questions.filter(question => question.slctOptId === question.crctOptId)
      .length

  const getIncorrectQuestionsCount = () =>
    questions.filter(
      question =>
        question.slctOptId !== null &&
        question.slctOptId !== question.crctOptId,
    ).length

  const renderUnattemptedQuestions = () => {
    const unattemptedQuestions = getUnattemptedQuestions()
    console.log(
      'TEST DEBUG:',
      JSON.stringify({questions, unattemptedQuestions}, null, 2),
    )

    if (unattemptedQuestions.length === 0) {
      return (
        <div className="unattempted-questions-container">
          <h1>Attempted all the questions</h1>
        </div>
      )
    }

    return (
      <div className="unattempted-questions-container">
        <h2>Unattempted Questions</h2>

        <ul>
          {unattemptedQuestions.map(question => (
            <li key={question.id} className="question-container">
              <h3>{question.question}</h3>

              <div className="options-wrapper">
                <ul className="options-container">
                  {question.options.map(option => (
                    <li key={option.id}>
                      {question.optionType === 'IMAGE' && (
                        <>
                          <button type="button" className="option">
                            <img
                              src={option.url}
                              alt={option.text}
                              className="option-image"
                            />
                          </button>

                          {(option.isCorrect === true ||
                            String(option.id) ===
                              String(question.crctOptId)) && (
                            <img
                              className="option-icon"
                              alt="correct checked circle"
                              src="https://assets.ccbp.in/frontend/react-js/quiz-game-check-circle-img.png"
                            />
                          )}
                        </>
                      )}

                      {question.optionType === 'SINGLE_SELECT' && (
                        <>
                          <input
                            type="radio"
                            id={`${question.id}-${option.id}`}
                            checked={option.id === question.crctOptId}
                            readOnly
                          />
                          <label htmlFor={`${question.id}-${option.id}`}>
                            {option.text}
                          </label>
                          {(option.isCorrect === true ||
                            String(option.id) ===
                              String(question.crctOptId)) && (
                            <img
                              className="option-icon"
                              alt="correct checked circle"
                              src="https://assets.ccbp.in/frontend/react-js/quiz-game-check-circle-img.png"
                            />
                          )}
                        </>
                      )}

                      {question.optionType === 'DEFAULT' && (
                        <>
                          <button type="button" className="option">
                            {option.text}
                          </button>

                          {(option.isCorrect === true ||
                            String(option.id) ===
                              String(question.crctOptId)) && (
                            <img
                              className="option-icon"
                              alt="correct checked circle"
                              src="https://assets.ccbp.in/frontend/react-js/quiz-game-check-circle-img.png"
                            />
                          )}
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  const CorrectAnswers = getCorrectAnswersCount()
  const IncorrectAnswers = getIncorrectQuestionsCount()
  const Unattempted = getUnattemptedQuestions().length

  return (
    <div className="page-container">
      <Header />
      <div className="report-container">
        <div className="score-board">
          <div className="score-container">
            <div className="score-circle">
              <p>
                <span className="score">{CorrectAnswers}</span>/{ttlQns}
              </p>
            </div>
            <div className="score-details">
              <div className="score-item">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/quiz-game-right-check-img.png"
                  alt="correct answer icon"
                  className="score-icon"
                />{' '}
                <p className="count">{CorrectAnswers} Correct answers</p>
              </div>
              <div className="score-item">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/quiz-game-wrong-check-img.png"
                  alt="incorrect answer icon"
                  className="score-icon"
                />{' '}
                <p className="count">{IncorrectAnswers} Incorrect answers</p>
              </div>
              <div className="score-item">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/quiz-game-un-answered-img.png"
                  alt="unattempted icon"
                  className="score-icon"
                />{' '}
                <p className="count">{Unattempted} Unattempted </p>
              </div>
            </div>
          </div>
          {renderUnattemptedQuestions()}
        </div>
      </div>
    </div>
  )
}

export default GameReportsRoute
