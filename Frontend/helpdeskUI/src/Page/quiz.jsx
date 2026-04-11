import React, { useState, useEffect } from "react";
import axios from "axios";
import { HelpCircle, RefreshCw, CheckCircle2, XCircle } from "lucide-react";
import toast from "react-hot-toast";

const Quiz = () => {

  const [data, setData] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [options, setOptions] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {

    try {

      const res = await axios.get(
        "http://localhost:3000/api/help",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setData(res.data);
      pickRandomQuestion(res.data);

    } catch (err) {
      toast.error("Cannot load quiz data");
    }

  };

  const pickRandomQuestion = (items) => {

    if (items.length < 4) {
      toast.error("Need at least 4 records to generate quiz");
      return;
    }

    const correctIndex = Math.floor(Math.random() * items.length);
    const correctAnswer = items[correctIndex];

    const wrongAnswers = items
      .filter((_, index) => index !== correctIndex)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3)
      .map(item => item.Value);

    const allOptions = [...wrongAnswers, correctAnswer.Value]
      .sort(() => 0.5 - Math.random());

    setCurrentQuestion(correctAnswer);
    setOptions(allOptions);
    setSelectedAnswer("");
    setShowResult(false);

  };

  const handleCheck = () => {

    if (!selectedAnswer) {
      toast.error("Please select an answer");
      return;
    }

    const correct = selectedAnswer === currentQuestion.Value;

    setIsCorrect(correct);
    setShowResult(true);

    if (correct) {
      toast.success("Correct answer");
    } else {
      toast.error("Wrong answer");
    }

  };

  if (!currentQuestion)
    return <div className="text-center mt-20">Loading question...</div>;

  return (

    <div className="max-w-2xl mx-auto p-6 mt-10 bg-white shadow-xl rounded-2xl">

      <div className="flex items-center gap-3 mb-8">
        <HelpCircle size={28}/>
        <h2 className="text-2xl font-bold">Training Quiz</h2>
      </div>

      <div className="bg-indigo-600 text-white p-6 rounded-xl mb-6">

        <p className="text-sm opacity-80">Issue Code</p>

        <h3 className="text-3xl font-bold mt-2">
          {currentQuestion.Key}
        </h3>

      </div>

      <div className="space-y-3 mb-6">

        {options.map((option, index) => (

          <button
            key={index}
            disabled={showResult}
            onClick={() => setSelectedAnswer(option)}
            className={`w-full p-4 border rounded-lg text-left
            ${selectedAnswer === option ? "border-indigo-500 bg-indigo-50" : "border-gray-200"}`}

          >
            {option}

            {showResult && option === currentQuestion.Value && (
              <CheckCircle2 className="inline ml-2 text-green-600"/>
            )}

            {showResult && selectedAnswer === option && option !== currentQuestion.Value && (
              <XCircle className="inline ml-2 text-red-600"/>
            )}

          </button>

        ))}

      </div>

      {!showResult ? (

        <button
          onClick={handleCheck}
          className="btn btn-primary w-full"
        >
          Submit Answer
        </button>

      ) : (

        <button
          onClick={() => pickRandomQuestion(data)}
          className="btn btn-outline w-full flex items-center justify-center gap-2"
        >
          <RefreshCw size={18}/> Next Question
        </button>

      )}

    </div>
  );
};

export default Quiz;