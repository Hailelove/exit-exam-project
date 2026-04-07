import React from "react";
import { CheckCircle2, XCircle, ArrowLeft, HelpCircle } from "lucide-react";

const CheckAnswers = ({ questions, selectedAnswers, onBack }) => {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Review Mode</h2>
            <p className="text-slate-500 text-sm">
              Correct answers are highlighted in green.
            </p>
          </div>
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
          >
            <ArrowLeft size={18} /> Back to Score
          </button>
        </div>

        {/* Question List */}
        <div className="space-y-6">
          {questions.map((q, index) => {
            const userAnswerIdx = selectedAnswers[index]; // Index (0, 1, 2, 3)
            const correctIdx = q.correctAnswer; // From your formattedQuestions
            const isCorrect = userAnswerIdx === correctIdx;

            return (
              <div
                key={index}
                className={`bg-white p-8 rounded-[32px] border-2 shadow-sm transition-all ${
                  isCorrect ? "border-green-100" : "border-red-100"
                }`}
              >
                <div className="flex items-start gap-5">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center font-black flex-shrink-0 ${
                      isCorrect
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {index + 1}
                  </div>

                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-slate-800 mb-6 leading-relaxed">
                      {q.questionText}
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {q.options.map((optionLabel, optIdx) => {
                        const isUserChoice = userAnswerIdx === optIdx;
                        const isRightAnswer = correctIdx === optIdx;

                        let style =
                          "border-slate-50 text-slate-500 bg-slate-50/50";
                        if (isRightAnswer)
                          style =
                            "border-green-500 bg-green-50 text-green-700 font-bold ring-1 ring-green-500";
                        if (isUserChoice && !isCorrect)
                          style =
                            "border-red-500 bg-red-50 text-red-700 font-bold ring-1 ring-red-500";

                        return (
                          <div
                            key={optIdx}
                            className={`p-4 rounded-2xl border-2 flex items-center gap-3 ${style}`}
                          >
                            <span className="text-xs font-black opacity-40">
                              {optIdx + 1}.
                            </span>
                            <span className="flex-1">{optionLabel}</span>
                            {isRightAnswer && <CheckCircle2 size={18} />}
                            {isUserChoice && !isCorrect && (
                              <XCircle size={18} />
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {!isCorrect && (
                      <div className="mt-4 p-3 bg-blue-50 rounded-xl flex items-center gap-2 text-sm text-blue-700">
                        <HelpCircle size={16} />
                        <span>
                          Correct answer:{" "}
                          <strong>{q.options[correctIdx]}</strong>
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CheckAnswers;
