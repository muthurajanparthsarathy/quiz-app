"use client";

import { useState } from "react";

// API quiz question type
interface APIQuizQuestion {
  question: string;
  options: string[];
  answer: string;
}

// State type for quiz question with extra fields
interface QuizQuestion extends APIQuizQuestion {
  selectedOption: string | null;
  showAnswer: boolean;
}

export default function Home() {
  const [quizData, setQuizData] = useState<QuizQuestion[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [numQuestions, setNumQuestions] = useState("");
  const [topics, setTopics] = useState("");

  const handleFetch = async () => {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ numQuestions: parseInt(numQuestions), topics }),
      });

      if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

      const data = await response.json();

      const quizWithState: QuizQuestion[] = data.quiz.map(
        (q: APIQuizQuestion) => ({
          ...q,
          selectedOption: null,
          showAnswer: false,
        })
      );

      setQuizData(quizWithState);
      setNumQuestions("");
      setTopics("");
    } catch (err) {
      console.error(err);
      setError("Failed to generate quiz. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOptionClick = (qIndex: number, option: string) => {
    setQuizData((prev) =>
      prev
        ? prev.map((q, i) =>
            i === qIndex ? { ...q, selectedOption: option, showAnswer: true } : q
          )
        : prev
    );
  };

  return (
    <div className="flex flex-col items-center p-4 mt-5">
      {/* Quiz Settings */}
      <div className="flex flex-col items-center mb-6 w-full max-w-md bg-white p-8 rounded-2xl shadow-2xl quiz-model border border-gray-100 transform transition-all duration-300 hover:shadow-2xl">
        {error && (
          <p className="text-red-600 mb-4 p-3 bg-red-50 rounded-lg border border-red-200 w-full text-center font-medium">
            {error}
          </p>
        )}

        <div className="w-full space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Number of Questions
            </label>
            <input
              type="number"
              value={numQuestions}
              onChange={(e) => setNumQuestions(e.target.value)}
              placeholder="How many questions?"
              min={1}
              className="w-full border-2 border-gray-200 p-3 rounded-xl focus:outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100 transition-all duration-200"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Topics
            </label>
            <textarea
              value={topics}
              onChange={(e) => setTopics(e.target.value)}
              placeholder="Enter topics separated by commas (e.g., JavaScript, React, CSS)"
              className="w-full border-2 border-gray-200 p-3 rounded-xl focus:outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100 transition-all duration-200 resize-none"
              rows={3}
            />
          </div>

          <button
            className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-4 py-3 rounded-xl w-full font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:from-gray-400 disabled:to-gray-500 disabled:hover:shadow-lg disabled:transform-none"
            onClick={handleFetch}
            disabled={isLoading}
          >
            {isLoading ? "Generating Quiz..." : "Create Quiz"}
          </button>
        </div>
      </div>

      {/* Quiz Questions Modal */}
      {quizData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">Quiz</h2>
                <button
                  onClick={() => setQuizData(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-6">
                {quizData.map((q, i) => (
                  <div key={i} className="border-b pb-6 last:border-b-0">
                    <p className="font-semibold mb-4 text-lg">
                      {i + 1}. {q.question}
                    </p>
                    <div className="grid gap-3">
                      {q.options.map((opt, j) => {
                        let bgColor = "border-gray-300 hover:bg-gray-50";
                        if (q.showAnswer) {
                          if (opt === q.answer) bgColor = "bg-green-100 border-green-500";
                          else if (opt === q.selectedOption && opt !== q.answer)
                            bgColor = "bg-red-100 border-red-500";
                          else bgColor = "border-gray-300";
                        }
                        return (
                          <button
                            key={j}
                            onClick={() => handleOptionClick(i, opt)}
                            disabled={q.showAnswer}
                            className={`w-full text-left p-4 border-2 rounded-lg transition-colors ${bgColor} ${
                              !q.showAnswer ? "cursor-pointer" : "cursor-default"
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {q.showAnswer && (
                      <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                        <p className="text-green-700 font-semibold">Answer: {q.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
