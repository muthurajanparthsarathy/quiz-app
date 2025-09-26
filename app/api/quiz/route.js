import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const { numQuestions, topics } = await req.json();

        if (!numQuestions || !topics) {
            return NextResponse.json(
                { message: "numQuestions and topics are required" },
                { status: 400 }
            );
        }

        const requestedQuestions = Math.min(numQuestions, 100);

        const prompt = `Generate EXACTLY ${requestedQuestions} multiple-choice questions about ${topics}.
Each question must have:
- 'question' field
- 'options' array with EXACTLY 4 options
- 'answer' field matching one of the options
Return ONLY a JSON array, no extra text.`;

        const apiKey = `AIzaSyCJbWmvGhkXvJFQOiFPGuDs3SchaKuHC7Y`;
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

        const response = await fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: { temperature: 0.3, maxOutputTokens: 8000 },
            }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || "Gemini API error");
        }

        const data = await response.json();
        const generatedText = data.candidates[0].content.parts[0].text;

        // Parse JSON safely
        let quizData;
        try {
            quizData = JSON.parse(generatedText.trim().replace(/```json|```/g, ""));
        } catch {
            const jsonMatch = generatedText.match(/\[[\s\S]*\]/);
            if (jsonMatch) quizData = JSON.parse(jsonMatch[0]);
            else throw new Error("Failed to parse JSON");
        }

        // Trim to requested number of questions
        const finalQuizData = quizData.slice(0, requestedQuestions);

        return NextResponse.json({
            message: "Quiz generated successfully",
            quiz: finalQuizData,
            totalQuestions: finalQuizData.length,
        });
    } catch (error) {
        console.error("Quiz generation error:", error);
        return NextResponse.json(
            { message: "Failed to generate quiz", error: error.message },
            { status: 500 }
        );
    }
}
