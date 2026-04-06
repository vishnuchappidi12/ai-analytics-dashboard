import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

// ✅ Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(req: Request) {
  try {
    // ✅ Check API key
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { result: "⚠️ API key missing in server." },
        { status: 500 }
      );
    }

    const { data, question } = await req.json();

    // ✅ Create model
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
    });

    // ✅ Prompt
    const prompt = `
You are a data analyst.

Dataset:
${JSON.stringify(data).slice(0, 2000)}

Question:
${question}

Give clear insights in simple bullet points.
`;

    // ✅ Call Gemini
    const result = await model.generateContent(prompt);

    // ⚠️ Important fix (safe extraction)
    const response = result.response;
    const text = response.text();

    return NextResponse.json({ result: text });

  } catch (error: any) {
    console.error("FULL ERROR:", error);

    return NextResponse.json(
      {
        result:
          error?.message ||
          "⚠️ AI failed. Please check API configuration.",
      },
      { status: 500 }
    );
  }
}