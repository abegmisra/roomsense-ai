import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini with the API key from .env.local
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(req: Request) {
  try {
    const { imageBase64, roomType, style, budgetOption } = await req.json();

    if (!imageBase64) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 });
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: 'GEMINI_API_KEY is not configured in .env.local' }, { status: 500 });
    }

    // Strip the data URL prefix if it exists (e.g., "data:image/jpeg;base64,...")
    const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, '');

    // Use the latest supported production model (gemini-3.6-flash)
    const model = genAI.getGenerativeModel({ model: "gemini-3.6-flash" });

    const prompt = `You are a world-class interior designer and architect. Analyze the provided image of a ${roomType}. The user wants to redesign it in a ${style} style with a ${budgetOption} budget.
    
Carefully assess the room's strengths, weaknesses, current colors, and layout. Provide actionable suggestions to achieve the desired style.

CRITICAL INSTRUCTIONS:
1. ONLY return recommendations that make sense for a ${roomType}. Never recommend kitchen items for a bedroom, etc.
2. Provide a realistic budget in Indian Rupees (INR) based on the Indian market.
3. Your response MUST be valid JSON matching this exact schema:

{
  "analysis": {
    "roomType": "",
    "currentStyle": "",
    "furniture": [],
    "wallColors": [],
    "flooring": "",
    "ceiling": "",
    "lighting": "",
    "spaceUtilization": "",
    "layout": "",
    "storageQuality": "",
    "naturalLight": "",
    "strengths": [],
    "weaknesses": [],
    "designScore": 0 // 0-100
  },
  "implementationPlan": {
    "paint": [],
    "furniture": [],
    "lighting": [],
    "curtains": [],
    "storage": [],
    "flooring": [],
    "decor": [],
    "plants": [],
    "accessories": [],
    "wallArt": [],
    "maintenance": [],
    "metadata": {
      "priority": "High", // High | Medium | Low
      "difficulty": "Easy", // Easy | Moderate | Hard
      "estimatedTime": "1 week"
    }
  },
  "budget": {
    "low": 0,
    "medium": 0,
    "premium": 0,
    "total": 0,
    "currency": "INR"
  },
  "shoppingList": [
    {
      "product": "",
      "category": "",
      "approxPriceINR": 0,
      "priority": "Mid Range", // Budget Friendly | Mid Range | Premium
      "reason": ""
    }
  ]
}

Generate structured JSON only. Never return markdown. Never return plain text.`;

    const imageParts = [
      {
        inlineData: {
          data: base64Data,
          mimeType: 'image/jpeg', // Gemini accepts jpeg/png
        },
      },
    ];

    const result = await model.generateContent([prompt, ...imageParts]);
    const response = await result.response;
    const text = response.text();

    // Clean up possible markdown code blocks from Gemini response
    const cleanJson = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

    let parsedResult;
    try {
      parsedResult = JSON.parse(cleanJson);
    } catch (e) {
      console.error("Failed to parse Gemini JSON:", cleanJson);
      return NextResponse.json({ error: 'Failed to parse AI response' }, { status: 500 });
    }

    return NextResponse.json(parsedResult);
  } catch (error: any) {
    console.error("========== GEMINI ERROR ==========");
    console.error(error);
    console.error(error?.message);
    console.error(error?.stack);
    console.error("==============================");

    return NextResponse.json(
      {
        error: error?.message || "Unknown Gemini error"
      },
      { status: 500 }
    );
  }
}
