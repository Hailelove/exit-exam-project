import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import {
  ChevronRight,
  ChevronLeft,
  Clock,
  RotateCcw,
  Home,
  CheckCircle2,
  ListFilter,
  Search,
  AlertCircle,
} from "lucide-react";
import Loader from "../components/Loader";
import CheckAnswers from "./CheckAnswer";

const QuizPage = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [courseTitle, setCourseTitle] = useState(""); // Add this state
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [showResult, setShowResult] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [timeFinished, settimeFinished] = useState(false);
  const [modalConfig, setModalConfig] = useState(false);

  const [timeLeft, setTimeLeft] = useState(60); // 60 seconds per question

  // 1. Modified submitQuiz to handle the results state
  const submitQuiz = useCallback(
    (isAuto = false) => {
      const answeredCount = Object.keys(selectedAnswers).length;

      // If time is UP (isAuto) OR they answered everything, show results
      if (isAuto || answeredCount === questions.length) {
        settimeFinished(true); // Trigger the results view
        setIsModalOpen(false);
      } else {
        setIsModalOpen(true);
      }
    },
    [selectedAnswers, questions.length],
  );

  // 2. Updated handleNext to pass 'true' when the timer expires on the last question
  const handleNext = useCallback(() => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setTimeLeft(60);
    } else {
      submitQuiz(true); // Auto-submit because time or questions ran out
    }
  }, [currentIdx, questions.length, submitQuiz]);

  // Timer Logic
  useEffect(() => {
    // If timer reaches 0, jump to next question
    if (timeLeft === 0) {
      handleNext();
      return;
    }

    // Tick every 1000ms (1 second)
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    // Cleanup: stop the timer if the component unmounts or index changes
    return () => clearInterval(timer);
  }, [timeLeft, handleNext]);

  useEffect(() => {
    const fetchQuestions = async () => {
      setLoading(true);
      try {
        // Use the courseId from useParams() to get specific questions
        const res = await axios.get(
          `http://localhost:5000/api/questions/quiz/${courseId}`,
        );

        // Ensure the data structure matches what your component expects
        // If your DB returns {question_text, options, correct_option}
        const formattedQuestions = res.data.map((q) => ({
          questionText: q.question_text,
          options: q.options, // Assuming this is an array
          correctAnswer: q.correct_option,
          difficulty: q.difficulty || "Medium",
        }));

        setQuestions(formattedQuestions);

        // If your backend returns the course name along with questions:
        if (res.data.length > 0 && res.data[0].course_name) {
          setCourseTitle(res.data[0].course_name);
        }
      } catch (err) {
        console.error("Error loading questions", err);
        // Fallback: if no questions found, keep array empty
        setQuestions([]);
      } finally {
        // Small delay for smooth loader experience
        setTimeout(() => setLoading(false), 800);
      }
    };

    if (courseId) {
      fetchQuestions();
    }
  }, [courseId]);
  const handleSelect = (optionIdx) => {
    setSelectedAnswers({ ...selectedAnswers, [currentIdx]: optionIdx });
  };

  if (showReview) {
    return (
      <CheckAnswers
        questions={questions}
        selectedAnswers={selectedAnswers}
        onBack={() => setShowReview(false)}
      />
    );
  }

  const calculateScore = () => {
    let score = 0;
    questions.forEach((q, i) => {
      if (selectedAnswers[i] === q.correctAnswer) score++;
    });
    return score;
  };

  if (timeFinished) {
    const score = calculateScore();
    const percentage = ((score / questions.length) * 100).toFixed(1);
    const isTimerExpired = timeLeft === 0;

    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6 animate-in fade-in duration-500">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 text-center border border-slate-100">
          {/* Dynamic Icon based on finish type */}
          <div className="mb-6">
            {isTimerExpired ? (
              <div className="bg-amber-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-amber-500" size={40} />
              </div>
            ) : (
              <div className="bg-green-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="text-green-500" size={40} />
              </div>
            )}

            <h2 className="text-3xl font-bold text-slate-900">
              {isTimerExpired ? "Time is Finished!" : "Exam Completed!"}
            </h2>
            <p className="text-slate-500 mt-2">
              {isTimerExpired
                ? "Your time ran out for this session."
                : "All questions have been submitted successfully."}
            </p>
          </div>

          {/* Score Card */}
          <div className="bg-slate-50 rounded-2xl p-6 mb-8 border border-slate-100">
            <div className="text-5xl font-black text-blue-600">
              {score} / {questions.length}
            </div>
            <div className="text-lg font-bold text-slate-400 mt-1">
              {percentage}% Accuracy
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <button
              onClick={() => setShowReview(true)}
              className="w-full flex items-center justify-center gap-2 bg-emerald-500 text-white py-3.5 rounded-xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-100"
            >
              <Search size={20} /> Show Answer
            </button>

            <button
              onClick={() => window.location.reload()}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3.5 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg"
            >
              <RotateCcw size={20} /> Try Again
            </button>

            <button
              onClick={() => navigate("/courses")}
              className="w-full flex items-center justify-center gap-2 bg-slate-100 text-slate-700 py-3.5 rounded-xl font-bold hover:bg-slate-200 transition-all"
            >
              <Home size={20} /> Back to Course
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showResult) {
    const score = calculateScore();
    const percentage = ((score / questions.length) * 100).toFixed(1);

    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 text-center border border-slate-100">
          <CheckCircle2 className="mx-auto text-green-500 mb-4" size={64} />
          <h2 className="text-3xl font-bold text-slate-900">Exam Completed!</h2>
          <div className="my-6">
            <div className="text-6xl font-black text-blue-600">
              {score} / {questions.length}
            </div>
            <div className="text-lg font-bold text-slate-400 mt-2">
              {percentage}%
            </div>
          </div>
          <div className="space-y-3">
            <button
              onClick={() => setShowReview(true)}
              className="w-full flex items-center justify-center gap-2 bg-emerald-500 text-white py-3 rounded-xl font-bold hover:bg-emerald-600 shadow-lg shadow-emerald-100 transition-all"
            >
              <Search size={20} /> Check Answers
            </button>
            <button
              onClick={() => window.location.reload()}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 shadow-lg transition-all"
            >
              <RotateCcw size={20} /> Try Again
            </button>
            <button
              onClick={() => navigate("/courses")}
              className="w-full flex items-center justify-center gap-2 bg-slate-100 text-slate-700 py-3 rounded-xl font-bold hover:bg-slate-200 transition-all"
            >
              <Home size={20} /> Back to Courses
            </button>
          </div>
        </div>
      </div>
    );
  }

  const formatTitle = (text) => {
    if (!text) return "Course";
    // Capitalizes the first letter and leaves the rest alone
    return text.charAt(0).toUpperCase() + text.slice(1);
  };

  // const handleFinish = () => {
  //   const answeredCount = Object.keys(selectedAnswers).length;

  //   // If they finished everything, just show results immediately
  //   if (answeredCount === questions.length) {
  //     setShowResult(true);
  //   } else {
  //     // If questions are missing, open our custom UI modal
  //     setIsModalOpen(true);
  //   }
  // };

  const handleFinish = () => {
    const answeredCount = Object.keys(selectedAnswers).length;
    const totalQuestions = questions.length;
    const isComplete = answeredCount === totalQuestions;

    // 1. Update the modal content dynamically based on progress
    if (isComplete) {
      setModalConfig({
        title: "Are you sure?",
        message:
          "You have answered all questions. Do you want to submit your exam now?",
        icon: <CheckCircle2 className="text-green-500" size={48} />,
        confirmText: "Yes, Submit Exam",
      });
    } else {
      setModalConfig({
        title: "Questions Missing!",
        message: `You have only answered ${answeredCount} out of ${totalQuestions} questions. Are you sure you want to finish?`,
        icon: <AlertCircle className="text-amber-500" size={48} />,
        confirmText: "Submit Anyway",
      });
    }

    // 2. Open the modal
    setIsModalOpen(true);
  };

  if (loading) return <Loader message="Analyzing Question Bank..." />;

  if (showResult) {
    const score = calculateScore();
    const percentage = ((score / questions.length) * 100).toFixed(1);

    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 text-center border border-slate-100">
          <CheckCircle2 className="mx-auto text-green-500 mb-4" size={64} />
          <h2 className="text-3xl font-bold text-slate-900">Exam Completed!</h2>
          <p className="text-slate-500 mt-2">Your Final Score</p>

          <div className="my-6">
            <div className="text-6xl font-black text-blue-600">
              {score} / {questions.length}
            </div>
            <div className="text-lg font-bold text-slate-400 mt-2">
              {percentage}%
            </div>
          </div>

          <div className="space-y-3">
            {/* Updated Button */}
            <button
              onClick={() => setShowReview(true)}
              className="w-full flex items-center justify-center gap-2 bg-emerald-500 text-white py-3 rounded-xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-100"
            >
              <Search size={20} /> Check Answers
            </button>

            <button
              onClick={() => window.location.reload()}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg"
            >
              <RotateCcw size={20} /> Try Again
            </button>

            <button
              onClick={() => navigate("/courses")}
              className="w-full flex items-center justify-center gap-2 bg-slate-100 text-slate-700 py-3 rounded-xl font-bold hover:bg-slate-200 transition-all"
            >
              <Home size={20} /> Back to Courses
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentIdx];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* SIDEBAR NAVIGATION */}
      <aside className="w-full md:w-72 bg-white border-r border-slate-200 p-6 flex flex-col h-screen sticky top-0">
        <div className="flex items-center gap-2 mb-6 text-slate-800 border-b pb-4">
          <ListFilter size={20} className="text-blue-600" />
          <h2 className="font-bold text-lg">Exam Map</h2>
        </div>

        <div className="grid grid-cols-4 gap-2 overflow-y-auto mb-6">
          {questions.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIdx(i)}
              className={`h-10 rounded-lg text-xs font-bold transition-all border-2 
                ${
                  currentIdx === i
                    ? "border-blue-600 bg-blue-50 text-blue-600 shadow-sm"
                    : selectedAnswers[i] !== undefined
                      ? "border-green-500 bg-green-50 text-green-600"
                      : "border-slate-100 bg-slate-50 text-slate-400 hover:border-slate-200"
                }
              `}
            >
              {i + 1}
            </button>
          ))}
        </div>

        <div className="mt-auto p-4 bg-slate-50 rounded-2xl border border-slate-100">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">
            Legend
          </p>
          <div className="flex flex-col gap-2 text-xs font-semibold">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span> Active
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>{" "}
              Answered
            </div>
          </div>
        </div>
      </aside>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-3xl p-8 shadow-2xl transform transition-all animate-in fade-in zoom-in duration-200">
            <div className="text-center">
              {/* Warning Icon */}
              <div className="w-20 h-20 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
              </div>

              <h3 className="text-2xl font-black text-slate-900 mb-2">
                Unfinished Exam
              </h3>
              <p className="text-slate-500 mb-8 leading-relaxed">
                You have only answered{" "}
                <span className="font-bold text-slate-800">
                  {Object.keys(selectedAnswers).length}
                </span>{" "}
                out of{" "}
                <span className="font-bold text-slate-800">
                  {questions.length}
                </span>{" "}
                questions. Are you sure you want to end the session now?
              </p>

              <div className="flex flex-col gap-3">
                <button
                  onClick={() => setShowResult(true)}
                  className="w-full py-4 bg-red-500 hover:bg-red-600 text-white rounded-2xl font-black shadow-lg shadow-red-200 transition-all"
                >
                  YES, SUBMIT ANYWAY
                </button>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="w-full py-4 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-2xl font-bold transition-all"
                >
                  NO, CONTINUE PRACTICE
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-8 shadow-2xl border border-slate-100 text-center animate-in zoom-in-95 duration-200">
            {/* Dynamic Icon */}
            <div className="flex justify-center mb-4">{modalConfig.icon}</div>

            <h3 className="text-2xl font-bold text-slate-900 mb-2">
              {modalConfig.title}
            </h3>

            <p className="text-slate-500 mb-8 leading-relaxed">
              {modalConfig.message}
            </p>

            <div className="flex flex-col gap-3">
              {/* Confirm Button */}
              <button
                onClick={() => {
                  setIsModalOpen(false);
                  settimeFinished(true); // Final submission trigger
                }}
                className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
              >
                {modalConfig.confirmText}
              </button>

              {/* Cancel Button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-full py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all"
              >
                Go Back
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MAIN QUESTION AREA */}
      <main className="flex-1 p-6 md:p-12">
        <div className="max-w-3xl mx-auto">
          {/* Header & Progress */}
          <div className="flex justify-between items-end mb-8">
            <div>
              <h1 className="text-2xl font-black text-slate-900 capitalize">
                {/* {courseTitle || "Course"} Question */}
                {formatTitle(courseTitle || "Course")} question
              </h1>
              <p className="text-slate-500 text-sm mt-1">
                Select the most appropriate answer for each question.
              </p>
            </div>
            <button
              onClick={handleFinish}
              className="text-red-500 font-bold text-sm bg-red-50 px-4 py-2 rounded-lg hover:bg-red-100 transition-colors"
            >
              Finish Exam
            </button>
          </div>

          {/* Question Card */}
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8 md:p-10 min-h-[500px] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <span className="bg-blue-600 text-white text-xs font-black px-3 py-1 rounded-full uppercase">
                  Question {currentIdx + 1}
                </span>
                <div className="h-1 flex-1 bg-slate-100 rounded-full overflow-hidden ml-4">
                  <div
                    className="h-full bg-blue-600 transition-all duration-300"
                    style={{
                      width: `${((currentIdx + 1) / questions.length) * 100}%`,
                    }}
                  ></div>
                </div>
              </div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-bold text-lg">Question {currentIdx + 1}</h2>

                {/* Visual Timer Display */}
                <div
                  className={`px-4 py-2 rounded-full font-mono font-bold ${
                    timeLeft <= 10
                      ? "bg-red-100 text-red-600 animate-pulse"
                      : "bg-blue-100 text-blue-600"
                  }`}
                >
                  00:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}
                </div>
              </div>

              <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-10 leading-relaxed">
                {currentQ?.questionText}
              </h3>

              <div className="space-y-4">
                {currentQ?.options.map((option, i) => (
                  <button
                    key={i}
                    onClick={() => handleSelect(i)}
                    className={`w-full text-left p-5 rounded-2xl border-2 transition-all flex justify-between items-center group
                      ${
                        selectedAnswers[currentIdx] === i
                          ? "border-blue-600 bg-blue-50 text-blue-700 font-bold shadow-md shadow-blue-100"
                          : "border-slate-50 bg-slate-50 hover:border-slate-200 text-slate-600 hover:bg-white"
                      }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black border-2
                        ${selectedAnswers[currentIdx] === i ? "bg-blue-600 border-blue-600 text-white" : "bg-white border-slate-200 text-slate-400 group-hover:border-blue-400"}
                      `}
                      >
                        {String.fromCharCode(65 + i)}
                      </span>
                      {option}
                    </div>
                    {selectedAnswers[currentIdx] === i && (
                      <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-12 pt-8 border-t border-slate-100">
              <button
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx(currentIdx - 1)}
                className="flex items-center gap-2 px-6 py-3 text-slate-500 font-bold hover:bg-slate-100 rounded-xl disabled:opacity-0 transition-all"
              >
                <ChevronLeft size={20} /> Previous
              </button>

              {currentIdx === questions.length - 1 ? (
                <button
                  onClick={handleFinish}
                  className="bg-green-600 text-white px-10 py-3 rounded-xl font-black hover:bg-green-700 shadow-lg shadow-green-200 transition-all active:scale-95 flex items-center gap-2"
                >
                  <CheckCircle2 size={20} /> SUBMIT EXAM
                </button>
              ) : (
                // <button
                //   onClick={() => setCurrentIdx(currentIdx + 1)}
                //   className="bg-slate-900 text-white px-10 py-3 rounded-xl font-black hover:bg-slate-800 shadow-lg shadow-slate-200 transition-all active:scale-95 flex items-center gap-2"

                // >
                //   NEXT <ChevronRight size={20} />
                // </button>
                <button
                  onClick={() => setCurrentIdx(currentIdx + 1)}
                  // Disable if we are on the last question
                  disabled={currentIdx >= questions.length - 1}
                  className={`px-10 py-3 rounded-xl font-black transition-all flex items-center gap-2 shadow-lg 
                  ${
                    currentIdx >= questions.length - 1
                      ? "bg-slate-300 text-slate-500 cursor-not-allowed shadow-none"
                      : "bg-slate-900 text-white hover:bg-slate-800 shadow-slate-200 active:scale-95"
                  }`}
                >
                  NEXT <ChevronRight size={20} />
                </button>
              )}
            </div>
          </div>

          <p className="text-center text-slate-400 text-[10px] mt-6 font-bold uppercase tracking-[0.3em]">
            Mekdela Amba University • SWE Department
          </p>
        </div>
      </main>
    </div>
  );
};

export default QuizPage;
