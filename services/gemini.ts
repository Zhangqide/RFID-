
import { GoogleGenAI, Type } from "@google/genai";
import { ClothingItem } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getSearchAssistance(query: string, inventory: ClothingItem[]): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `用户正在搜索: "${query}". 
      当前库存信息: ${JSON.stringify(inventory.map(i => ({ name: i.name, sku: i.sku, loc: i.location })))}.
      请提供非常简短的、适合 PDA 终端显示的建议（最多20个汉字），告诉店员去哪里找或者哪个商品最匹配。`,
      config: {
        temperature: 0.7,
        maxOutputTokens: 100,
      }
    });
    return response.text || "正在扫描库存...";
  } catch (error) {
    console.error("AI Assistant error:", error);
    return "库存数据已就绪，可随时扫描。";
  }
}
