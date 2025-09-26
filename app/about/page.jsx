function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About QuizMaster</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Learn more about our interactive quiz platform designed to make learning fun and engaging.
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left Column */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">What We Offer</h2>
              <p className="text-gray-600 mb-6">
                QuizMaster is an innovative platform that allows you to create customized quizzes 
                on any topic imaginable. Whether you're studying for exams, preparing for interviews, 
                or just want to challenge yourself, we've got you covered.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-red-100 p-2 rounded-lg mr-4">
                    <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Custom Quizzes</h3>
                    <p className="text-gray-600 text-sm">Generate quizzes based on your preferred topics and difficulty</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-red-100 p-2 rounded-lg mr-4">
                    <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Instant Feedback</h3>
                    <p className="text-gray-600 text-sm">Get immediate results with detailed explanations</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-red-100 p-2 rounded-lg mr-4">
                    <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Secure & Private</h3>
                    <p className="text-gray-600 text-sm">Your data and progress are always protected</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">How It Works</h2>
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4">1</div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Choose Your Topics</h3>
                    <p className="text-gray-600 text-sm">Enter any subjects or topics you want to be quizzed on</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4">2</div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Set Questions</h3>
                    <p className="text-gray-600 text-sm">Select how many questions you'd like in your quiz</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4">3</div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Take the Quiz</h3>
                    <p className="text-gray-600 text-sm">Answer questions in our interactive modal interface</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4">4</div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Learn & Improve</h3>
                    <p className="text-gray-600 text-sm">Review your answers and understand the correct solutions</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <div className="bg-red-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">AI-Powered</h3>
            <p className="text-gray-600 text-sm">Smart quiz generation using advanced algorithms</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <div className="bg-red-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Time Efficient</h3>
            <p className="text-gray-600 text-sm">Quick setup and instant quiz generation</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <div className="bg-red-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">For Everyone</h3>
            <p className="text-gray-600 text-sm">Students, professionals, and lifelong learners</p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-red-500 rounded-2xl p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">Ready to Test Your Knowledge?</h2>
          <p className="mb-6 opacity-90">Join thousands of learners who are already improving their skills with QuizMaster</p>
          <a href="/" className="bg-white text-red-500 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors duration-200">
            Start Quiz Now
          </a>
        </div>
      </div>
    </div>
  );
}

export default About;