import { useState, useEffect } from "react";
// import "./Quiz.css";
import Navigation from "../components/Navigation";
import home from "../assets/bg.jpg";
import { Link, useNavigate } from "react-router-dom";

const Quiz = () => {
  const navigate = useNavigate();
  const choice = [
    "Not at all",
    "A little bit",
    "Moderately",
    "Quite a bit",
    "Extremely",
  ];

  const quiz = {
    questions: [
      // Existing questions
      {
        number: 1,
        question:
          "For the past week, how much were you bothered by Nervousness or shakiness inside?",
        choices: choice,
      },
      {
        number: 2,
        question:
          "For the past week, how much were you bothered by Faintness or dizziness?",
        choices: choice,
      },
      {
        number: 3,
        question:
          "For the past week, how much were you bothered by The idea that someone else can control your thoughts?",
        choices: choice,
      },
      {
        number: 4,
        question:
          "For the past week, how much were you bothered by Feeling others are to blame for most of your troubles?",
        choices: choice,
      },
      {
        number: 5,
        question:
          "For the past week, how much were you bothered by Trouble remembering things?",
        choices: choice,
      },
      {
        number: 6,
        question:
          "For the past week, how much were you bothered by Feeling easily annoyed or irritated?",
        choices: choice,
      },
      {
        number: 7,
        question:
          "For the past week, how much were you bothered by Pains in heart or chest?",
        choices: choice,
      },
      {
        number: 8,
        question:
          "For the past week, how much were you bothered by Feeling afraid in open spaces or on the streets?",
        choices: choice,
      },
      {
        number: 9,
        question:
          "For the past week, how much were you bothered by Thoughts of ending your life?",
        choices: choice,
      },
      {
        number: 10,
        question:
          "For the past week, how much were you bothered by Feeling that most people cannot be trusted?",
        choices: choice,
      },
      // Additional questions
      {
        number: 11,
        question:
          "For the past week, how much were you bothered by Poor appetite?",
        choices: choice,
      },
      {
        number: 12,
        question:
          "For the past week, how much were you bothered by Suddenly scared for no reason?",
        choices: choice,
      },
      {
        number: 13,
        question:
          "For the past week, how much were you bothered by Temper outbursts that you could not control?",
        choices: choice,
      },
      {
        number: 14,
        question:
          "For the past week, how much were you bothered by Feeling blocked in getting things done?",
        choices: choice,
      },
      {
        number: 15,
        question:
          "For the past week, how much were you bothered by Feeling lonely?",
        choices: choice,
      },
      {
        number: 16,
        question:
          "For the past week, how much were you bothered by Feeling blue?",
        choices: choice,
      },
      {
        number: 17,
        question:
          "For the past week, how much were you bothered by Feeling no interest in things?",
        choices: choice,
      },
      {
        number: 18,
        question:
          "For the past week, how much were you bothered by Feeling fearful?",
        choices: choice,
      },
      {
        number: 19,
        question:
          "For the past week, how much were you bothered by Your feelings being easily hurt?",
        choices: choice,
      },
      {
        number: 20,
        question:
          "For the past week, how much were you bothered by Feeling that people are unfriendly or dislike you?",
        choices: choice,
      },
      {
        number: 21,
        question:
          "For the past week, how much were you bothered by Nausea or upset stomach?",
        choices: choice,
      },
      {
        number: 22,
        question:
          "For the past week, how much were you bothered by Feeling inferior to others?",
        choices: choice,
      },
      {
        number: 23,
        question:
          "For the past week, how much were you bothered by Feeling that you are watched or talked about by others?",
        choices: choice,
      },
      {
        number: 24,
        question:
          "For the past week, how much were you bothered by Trouble falling asleep?",
        choices: choice,
      },
      {
        number: 25,
        question:
          "For the past week, how much were you bothered by Having to check and double-check what you do?",
        choices: choice,
      },
      {
        number: 26,
        question:
          "For the past week, how much were you bothered by Difficulty making decisions?",
        choices: choice,
      },
      {
        number: 27,
        question:
          "For the past week, how much were you bothered by Feeling afraid to travel on buses, subways, or trains?",
        choices: choice,
      },
      {
        number: 28,
        question:
          "For the past week, how much were you bothered by Trouble getting your breath?",
        choices: choice,
      },
      {
        number: 29,
        question:
          "For the past week, how much were you bothered by Hot or cold spells?",
        choices: choice,
      },
      {
        number: 30,
        question:
          "For the past week, how much were you bothered by Having to avoid certain things, places, or activities because they frighten you?",
        choices: choice,
      },
      {
        number: 31,
        question:
          "For the past week, how much were you bothered by Your mind going blank?",
        choices: choice,
      },
      {
        number: 32,
        question:
          "For the past week, how much were you bothered by Numbness or tingling in parts of your body?",
        choices: choice,
      },
      {
        number: 33,
        question:
          "For the past week, how much were you bothered by Feeling hopeless about the future?",
        choices: choice,
      },
      {
        number: 34,
        question:
          "For the past week, how much were you bothered by Trouble concentrating?",
        choices: choice,
      },
      {
        number: 35,
        question:
          "For the past week, how much were you bothered by Feeling weak in parts of your body?",
        choices: choice,
      },
      {
        number: 36,
        question:
          "For the past week, how much were you bothered by Feeling tense or keyed up?",
        choices: choice,
      },
      {
        number: 37,
        question:
          "For the past week, how much were you bothered by Thoughts of death or dying?",
        choices: choice,
      },
      {
        number: 38,
        question:
          "For the past week, how much were you bothered by Having urges to beat, injure, or harm someone?",
        choices: choice,
      },
      {
        number: 39,
        question:
          "For the past week, how much were you bothered by Having urges to break or smash things?",
        choices: choice,
      },
      {
        number: 40,
        question:
          "For the past week, how much were you bothered by Feeling very self-conscious with others?",
        choices: choice,
      },
      {
        number: 41,
        question:
          "For the past week, how much were you bothered by Feeling uneasy in crowds, such as shopping or at a movie?",
        choices: choice,
      },
      {
        number: 42,
        question:
          "For the past week, how much were you bothered by Spells of terror or panic?",
        choices: choice,
      },
      {
        number: 43,
        question:
          "For the past week, how much were you bothered by Getting into frequent arguments?",
        choices: choice,
      },
      {
        number: 44,
        question:
          "For the past week, how much were you bothered by Feeling nervous when you are left alone?",
        choices: choice,
      },
      {
        number: 45,
        question:
          "For the past week, how much were you bothered by Others not giving you proper credit for your achievements?",
        choices: choice,
      },
      {
        number: 46,
        question:
          "For the past week, how much were you bothered by Feeling lonely even when you are with people?",
        choices: choice,
      },
      {
        number: 47,
        question:
          "For the past week, how much were you bothered by Feeling so restless you couldn't sit still?",
        choices: choice,
      },
      {
        number: 48,
        question:
          "For the past week, how much were you bothered by Feelings of worthlessness?",
        choices: choice,
      },
      {
        number: 49,
        question:
          "For the past week, how much were you bothered by Feeling that people will take advantage of you if you let them?",
        choices: choice,
      },
      {
        number: 50,
        question:
          "For the past week, how much were you bothered by The idea that you should be punished for your sins?",
        choices: choice,
      },
      {
        number: 51,
        question:
          "For the past week, how much were you bothered by Never feeling close to another person?",
        choices: choice,
      },
      {
        number: 52,
        question:
          "For the past week, how much were you bothered by Feelings of guilt?",
        choices: choice,
      },
      {
        number: 53,
        question:
          "For the past week, how much were you bothered by The idea that something is wrong with your mind?",
        choices: choice,
      },
      // Add more questions here if needed
    ],
  };

  const [userResponses, setUserResponses] = useState(
    Array(quiz.questions.length).fill(null)
  );
  const [activeQuestion, setActiveQuestion] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswerIndex, setSelectedAnswerIndex] = useState(null);

  // Check authentication and resume mode on component mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    
    // Check if we're in resume mode
    const urlParams = new URLSearchParams(window.location.search);
    const isResumeMode = urlParams.get('resume') === 'true';
    
    if (isResumeMode) {
      console.log("=== RESUME MODE DEBUG ===");
      
      // Load previous responses from localStorage
      const savedResponses = localStorage.getItem('userResponses');
      
      console.log("Saved responses found:", !!savedResponses);
      console.log("Saved responses:", savedResponses);
      
      if (savedResponses) {
        const responses = JSON.parse(savedResponses);
        console.log("Parsed responses:", responses);
        console.log("Response length:", responses.length);
        
        setUserResponses(responses);
        
        // Find first unanswered question (value null)
        const firstUnansweredIndex = responses.findIndex(response => response === null);
        console.log("First unanswered index:", firstUnansweredIndex);
        console.log("All responses with indices:", responses.map((r, i) => `${i}:${r}`));
        
        if (firstUnansweredIndex !== -1) {
          setActiveQuestion(firstUnansweredIndex);
          console.log("Setting active question to:", firstUnansweredIndex);
        } else {
          // All questions answered, go to results
          console.log("All questions answered, going to results");
          setShowResult(true);
        }
        
        console.log("Quiz resumed with responses:", responses);
        console.log("Starting at question:", firstUnansweredIndex);
      } else {
        console.log("No saved responses found");
      }
      
      console.log("=== END RESUME DEBUG ===");
    }
  }, [navigate]);

  const { questions } = quiz;
  const { question, choices } = questions[activeQuestion];

  const submitQuiz = (finalResponses) => {
    // Create a new FormData object
    const formData = new FormData();

    // Replace any nulls with -1 for the backend (if any manage to slip through)
    const formattedResponses = finalResponses.map(r => r === null ? -1 : r);
    const userResponsesString = formattedResponses.join(",");
    console.log("=== SUBMITTING QUIZ ===");
    console.log("User responses:", finalResponses);
    console.log("Formatted user responses string:", userResponsesString);
    
    // Append the comma-separated string as a field in the FormData
    formData.append("mental_report", userResponsesString);

    // Check if user is logged in, otherwise use guest identifier
    const userEmail = localStorage.getItem("token");
    if (userEmail) {
      formData.append("email", userEmail);
    }

    // Send a POST request to "/mental" with FormData
    fetch("http://localhost:5000/mental", {
      mode: "cors",
      method: "POST",
      body: formData,
    })
      .then((response) => response.json())
      .then((data) => {
        console.log("=== QUIZ RESPONSE DEBUG ===");
        console.log("Full response data:", data);
        
        // Store the full array as a comma-separated string
        const resultString = data['mental_report'][0].join(",");
        localStorage.setItem("result", resultString);
        
        // Store original responses for resume functionality
        localStorage.setItem('originalResponses', JSON.stringify(finalResponses));
        
        // Store metadata if available
        if (data.metadata) {
          const metadataString = JSON.stringify(data.metadata);
          localStorage.setItem("result_metadata", metadataString);
        }
        
        // Clear resume data after successful completion
        localStorage.removeItem('userResponses');
        console.log("=== END QUIZ RESPONSE DEBUG ===");
      })
      .catch((error) => {
        console.error("Error sending POST request:", error);
      });
  };

  const onClickNext = () => {
    setSelectedAnswerIndex(null);
    
    // Save current responses to localStorage for potential resume
    localStorage.setItem('userResponses', JSON.stringify(userResponses));

    console.log("=== NAVIGATION DEBUG ===");
    console.log("Current question:", activeQuestion);
    console.log("Total questions:", questions.length);
    console.log("Current responses:", userResponses);
    
    // Check if we're in resume mode or normal mode
    const urlParams = new URLSearchParams(window.location.search);
    const isResumeMode = urlParams.get('resume') === 'true';
    console.log("Is resume mode:", isResumeMode);
    
    if (activeQuestion !== questions.length - 1) {
      if (isResumeMode) {
        // In resume mode, find next unanswered question
        const nextUnansweredIndex = userResponses.findIndex((response, index) => 
          index > activeQuestion && response === null
        );
        
        console.log("Next unanswered index:", nextUnansweredIndex);
        
        if (nextUnansweredIndex !== -1) {
          setActiveQuestion(nextUnansweredIndex);
          console.log("Moving to next unanswered question:", nextUnansweredIndex);
        } else {
          // If at end but there are unanswered questions before, loop back
          const firstUnanswered = userResponses.findIndex(response => response === null);
          if (firstUnanswered !== -1) {
            setActiveQuestion(firstUnanswered);
            console.log("Looping back to unanswered question:", firstUnanswered);
          } else {
            console.log("No more unanswered questions, going to results");
            setShowResult(true);
            submitQuiz(userResponses);
          }
        }
      } else {
        // Normal mode - just go to next question
        setActiveQuestion((prev) => prev + 1);
        console.log("Normal mode, moving to next question:", activeQuestion + 1);
      }
    } else {
      // Go to results unconditionally if we hit the final question
      console.log("Last question, going to results");
      setShowResult(true);
      submitQuiz(userResponses);
    }
  };

  const onAnswerSelected = (index) => {
    setSelectedAnswerIndex(index);
    setUserResponses((prevResponses) => {
      const updatedResponses = [...prevResponses];
      updatedResponses[activeQuestion] = index; // Store the selected answer index
      
      console.log("=== ANSWER SELECTED ===");
      console.log("Question:", activeQuestion);
      console.log("Answer index:", index);
      console.log("Updated responses:", updatedResponses);
      
      // Save responses to localStorage for resume functionality
      localStorage.setItem('userResponses', JSON.stringify(updatedResponses));
      console.log("Saved to localStorage");
      
      return updatedResponses;
    });
  };

  const addLeadingZero = (number) => (number > 9 ? number : `0${number}`);

  return (
    <>
      <Navigation />
      <div
        className="flex items-center justify-center min-h-screen"
        style={{
          backgroundImage: `url(${home})`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="bg-blue-100 p-6 rounded-lg shadow-lg w-full md:w-2/3 lg:w-1/2">
          <div className="quiz-container bg-blue-100 p-4 rounded-lg shadow-lg">
            {!showResult ? (
              <div>
                <div>
                  <span className="active-question-no text-blue-500 font-semibold">
                    {addLeadingZero(activeQuestion + 1)}
                  </span>
                  <span className="total-question text-blue-500 font-semibold">
                    /{addLeadingZero(questions.length)}
                  </span>
                </div>
                <h2 className="text-xl text-blue-800 font-semibold mb-4">
                  {question}
                </h2>
                <ul>
                  {choices.map((answer, index) => (
                    <li
                      onClick={() => onAnswerSelected(index)}
                      key={answer}
                      className={`text-blue-700 cursor-pointer transition duration-300 ease-in-out ${
                        selectedAnswerIndex === index
                          ? "selected-answer bg-blue-500 text-white"
                          : "bg-blue-200"
                      } hover:bg-blue-400 hover:text-white rounded-md py-2 px-4 mb-2`}
                    >
                      {answer}
                    </li>
                  ))}
                </ul>
                <div className="flex justify-end mt-4">
                  <button
                    onClick={onClickNext}
                    className={`bg-blue-500 text-white font-semibold px-4 py-2 rounded-md hover:bg-blue-600`}
                  >
                    {activeQuestion === questions.length - 1
                      ? "Finish"
                      : "Next"}
                  </button>
                </div>
              </div>
            ) : (
              <div className="result text-blue-800">
                <h3 className="text-2xl font-semibold">Result</h3>
                <p className="text-lg">
                  Test Completed!{" "}
                  {/* <span className="font-semibold">{questions.length}</span> */}
                </p>
                {/* <p className="text-lg">
                  View Your Results:{" "}
                  <span className="font-semibold">
                    {userResponses.join(", ")}
                  </span>
                </p> */}
                <br />
                {/* Display the POST response here */}
                {/* {postResponse && (
                  <div>
                    <p className="text-lg">
                      POST Response:{" "}
                      <span className="font-semibold">
                        {JSON.stringify(postResponse)}
                      </span>
                    </p>
                  </div>
                )} */}
                <Link to="/result" className="text-blue-500 hover:underline">
                  View Your Results
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Quiz;
