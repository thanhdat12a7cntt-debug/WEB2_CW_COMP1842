import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { HelpCircle, RefreshCw, CheckCircle2, XCircle, Trophy, Flame } from "lucide-react";
import toast from "react-hot-toast";

const Quiz = () => {
  const [data, setData] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [options, setOptions] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(true);

  // 1. Khai báo State cho Score và Streak
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);

  // Hàm chọn ngẫu nhiên câu hỏi
  const pickRandomQuestion = useCallback((items) => {
    if (!items || items.length < 4) {
      toast.error("Need at least 4 records to generate quiz");
      return;
    }

    const correctIndex = Math.floor(Math.random() * items.length);
    const correctAnswer = items[correctIndex];

    const wrongAnswers = items
      .filter((_, index) => index !== correctIndex)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3)
      .map((item) => item.Value);

    const allOptions = [...wrongAnswers, correctAnswer.Value].sort(
      () => 0.5 - Math.random()
    );

    setCurrentQuestion(correctAnswer);
    setOptions(allOptions);
    setSelectedAnswer("");
    setShowResult(false);
  }, []);

  // Hàm lấy dữ liệu API
  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axios.get("/api/help");
      setData(res.data);
      pickRandomQuestion(res.data);
    } catch (err) {
      toast.error("Cannot load quiz data");
    } finally {
      setLoading(false);
    }
  }, [pickRandomQuestion]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // 2. Cập nhật logic tính Score & Streak khi nộp bài
  const handleCheck = () => {
    if (!selectedAnswer) {
      toast.error("Please select an answer");
      return;
    }

    const correct = selectedAnswer === currentQuestion.Value;
    setShowResult(true);

    if (correct) {
      setScore((prev) => prev + 10);
      setStreak((prev) => prev + 1);
      toast.success("Correct answer! (+10 pts)");
    } else {
      setStreak(0); // Reset streak về 0 nếu trả lời sai
      toast.error("Wrong answer!");
    }
  };

  if (loading)
    return <div className="text-center mt-20 font-medium text-gray-600">Loading question...</div>;

  if (!currentQuestion)
    return (
      <div className="text-center mt-20 text-red-500 font-medium">
        Need at least 4 records in database to create a quiz.
      </div>
    );

  return (
    <div className="max-w-2xl mx-auto p-6 mt-10 bg-white shadow-xl rounded-2xl">
      {/* Header + Điểm số & Streak */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b">
        <div className="flex items-center gap-3">
          <HelpCircle size={28} className="text-indigo-600" />
          <h2 className="text-2xl font-bold">Training Quiz</h2>
        </div>

        {/* 3. Hiển thị Score và Streak */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 bg-amber-50 text-amber-700 px-3 py-1.5 rounded-full font-semibold border border-amber-200">
            <Trophy size={18} className="text-amber-500" />
            <span>{score} pts</span>
          </div>

          <div className="flex items-center gap-1 bg-orange-50 text-orange-600 px-3 py-1.5 rounded-full font-semibold border border-orange-200">
            <Flame size={18} className="text-orange-500" />
            <span>{streak} Streak</span>
          </div>
        </div>
      </div>

      <div className="bg-indigo-600 text-white p-6 rounded-xl mb-6">
        <p className="text-sm opacity-80">Issue Code / Key</p>
        <h3 className="text-3xl font-bold mt-2">{currentQuestion.Key}</h3>
      </div>

      <div className="space-y-3 mb-6">
        {options.map((option, index) => {
          let buttonStyle = "border-gray-200 hover:bg-gray-50";
          if (selectedAnswer === option) {
            buttonStyle = "border-indigo-500 bg-indigo-50 font-medium";
          }

          if (showResult) {
            if (option === currentQuestion.Value) {
              buttonStyle = "border-green-500 bg-green-50 text-green-700 font-medium";
            } else if (selectedAnswer === option) {
              buttonStyle = "border-red-500 bg-red-50 text-red-700";
            }
          }

          return (
            <button
              key={index}
              disabled={showResult}
              onClick={() => setSelectedAnswer(option)}
              className={`w-full p-4 border rounded-lg text-left flex items-center justify-between transition-all ${buttonStyle}`}
            >
              <span>{option}</span>

              {showResult && option === currentQuestion.Value && (
                <CheckCircle2 className="text-green-600 shrink-0" size={20} />
              )}

              {showResult &&
                selectedAnswer === option &&
                option !== currentQuestion.Value && (
                  <XCircle className="text-red-600 shrink-0" size={20} />
                )}
            </button>
          );
        })}
      </div>

      {!showResult ? (
        <button
          onClick={handleCheck}
          className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition-colors"
        >
          Submit Answer
        </button>
      ) : (
        <button
          onClick={() => pickRandomQuestion(data)}
          className="w-full py-3 border border-indigo-600 text-indigo-600 hover:bg-indigo-50 font-semibold rounded-lg flex items-center justify-center gap-2 transition-colors"
        >
          <RefreshCw size={18} /> Next Question
        </button>
      )}
    </div>
  );
};

export default Quiz;