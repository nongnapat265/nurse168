
import { GoogleGenAI } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAIRecommendation = async (prompt: string) => {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "คุณคือผู้เชี่ยวชาญด้านการประสานงานบุคลากรในโรงพยาบาล ให้คำแนะนำสั้นๆ ได้ใจความ เป็นมืออาชีพ เกี่ยวกับการจัดตารางเวรพยาบาลสำหรับโรงพยาบาลในไทย โดยใช้ภาษาไทยที่สุภาพและเหมาะสม",
        temperature: 0.7,
      }
    });
    return response.text || "ขออภัย ไม่สามารถสร้างคำแนะนำได้ในขณะนี้";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "เกิดข้อผิดพลาดในการเชื่อมต่อกับ AI กรุณาตรวจสอบการเชื่อมต่อของคุณ";
  }
};
