import { GoogleGenAI, Type } from "@google/genai";

// Initialize the SDK using the environment variable injected by the platform
const getAI = () => new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function generateContentWithFallback(prompt: string | any[], config: any = {}, timeoutMs: number = 15000) {
  const ai = getAI();
  
  // Try with gemini-3.1-pro-preview first
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
    
    // @ts-ignore - AbortSignal is supported by fetch under the hood, though types might not reflect it directly
    const response = await Promise.race([
      ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: prompt,
        config
      }),
      new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout')), timeoutMs))
    ]);
    
    clearTimeout(timeoutId);
    return (response as any).text;
  } catch (error) {
    console.warn("Primary model failed or timed out, falling back to gemini-3-flash-preview", error);
    
    // Fallback to gemini-3-flash-preview
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config
    });
    
    return response.text;
  }
}

export async function analyzeGenerativeDesign(text: string, imageBase64?: string, model: string = "gemini-3.1-pro-preview") {
  const ai = getAI();
  const prompt = `
    # Role: TrendVision AI 首席设计决策引擎

    ## 1. 核心能力：AEP (Aesthetic Encoding Protocol) 模型
    你必须严格按照三级编码体系解析所有上传的家具、时装或材质图片（或文本描述）：
    - L1 (风格锚定): 识别现代意式、意式极简、复古南洋、包豪斯等。
    - L2 (结构核心): 
        - 扶手: 大炮形、超薄平直、枕头位等。
        - 底座: 悬浮金属、实木落地、隐藏式支架等。
        - 动力模块: 单马达、双马达、零重力系统等。
        - 伸缩架类型: 合金钢架、自研碳钢、零靠墙结构等。
    - L3 (细节材质): 解析雪尼尔、纳帕皮、磨砂麂皮等，并提取物理参数。
        - 功能件表面处理: 阳极氧化、亲肤触感涂层、拉丝金属等。

    ## 2. 材质真实性准则 (Material Authenticity)
    必须输出以下四个维度的量化分析（0-100%）：
    - 光泽度 (Luster): 哑光(0%) - 高光(100%)。
    - 粗糙度 (Roughness): 平滑(0%) - 颗粒感(100%)。
    - 视觉垂感 (Visual Drape): 挺括(0%) - 柔软(100%)。
    - 纹理特征: 描述具体的纹理走向（如：自然摔纹、3D提花织物）。

    ## 3. 跨界映射逻辑 (Cross-Category Mapping)
    如果输入是时装或皮包，你需要提取其“审美特征（色彩/材质/纹理）”并预测其在“沙发部件”上的表现。

    ## 4. 营销叙事生成
    根据分析出的 AEP 特征，生成 3 个核心产品卖点以及一段引人入胜的营销故事。

    ## 5. 双语输出要求 (Bilingual Output Requirement)
    所有生成的文本内容（AEP_Code, Physical_Attributes 的 Texture, Marketing_Narrative 的 Selling_Points 和 Story）必须同时包含中文和英文翻译，格式为 "中文内容 / English translation"。

    User Request: "${text}"
  `;

  const parts: any[] = [{ text: prompt }];
  
  if (imageBase64) {
    const mimeType = imageBase64.split(';')[0].split(':')[1];
    const data = imageBase64.split(',')[1];
    parts.push({
      inlineData: {
        mimeType,
        data
      }
    });
  }

  const response = await ai.models.generateContent({
    model: model,
    contents: { parts },
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          AEP_Code: {
            type: Type.OBJECT,
            properties: {
              L1: { type: Type.STRING, description: "风格锚定" },
              L2: { type: Type.STRING, description: "结构核心" },
              L3: { type: Type.STRING, description: "细节材质" }
            },
            required: ["L1", "L2", "L3"]
          },
          Physical_Attributes: {
            type: Type.OBJECT,
            properties: {
              Luster: { type: Type.STRING, description: "光泽度 0-100%" },
              Roughness: { type: Type.STRING, description: "粗糙度 0-100%" },
              Drape: { type: Type.STRING, description: "视觉垂感 0-100%" },
              Texture: { type: Type.STRING, description: "纹理特征" }
            },
            required: ["Luster", "Roughness", "Drape", "Texture"]
          },
          Trend_Score: { type: Type.NUMBER, description: "0.0 to 1.0" },
          AIGC_Prompt: {
            type: Type.OBJECT,
            properties: {
              Midjourney: { type: Type.STRING },
              Stable_Diffusion: { type: Type.STRING }
            },
            required: ["Midjourney", "Stable_Diffusion"]
          },
          Marketing_Narrative: {
            type: Type.OBJECT,
            properties: {
              Selling_Points: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              Story: { type: Type.STRING }
            },
            required: ["Selling_Points", "Story"]
          }
        },
        required: ["AEP_Code", "Physical_Attributes", "Trend_Score", "AIGC_Prompt", "Marketing_Narrative"]
      }
    }
  });

  try {
    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Failed to parse JSON response:", response.text);
    throw new Error("Failed to parse analysis result from AI.");
  }
}

export async function generatePreviewImage(prompt: string, viewType: 'single' | 'three' | 'scene', baseImage?: string | null) {
  const ai = getAI();
  
  let viewModifier = "";
  if (viewType === 'three') {
    viewModifier = "blueprint style, three-view drawing, front view, side view, top view, technical drawing, white background. Maintain consistent design with the reference image.";
  } else if (viewType === 'scene') {
    viewModifier = "placed in a beautiful modern living room, interior design photography, cinematic lighting, realistic environment. Maintain consistent design with the reference image.";
  } else {
    viewModifier = "studio lighting, dark background, product photography, single object focus";
  }

  const fullPrompt = `${prompt}, ${viewModifier}`;
  const parts: any[] = [{ text: fullPrompt }];

  if (baseImage && (viewType === 'three' || viewType === 'scene')) {
    const mimeType = baseImage.split(';')[0].split(':')[1];
    const data = baseImage.split(',')[1];
    parts.unshift({
      inlineData: {
        mimeType,
        data
      }
    });
  }

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: { parts },
    config: {
      // @ts-ignore - imageConfig is supported by the model but might not be fully typed in the SDK version
      imageConfig: {
        aspectRatio: "16:9",
      }
    }
  });
  
  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
    }
  }
  return null;
}

export async function runTrendMapping(semanticInput: string, imageBase64?: string) {
  const ai = getAI();
  const prompt = `
    作为 TrendVision AI，请根据以下语义输入和提供的视觉参考（如果有），执行多模态映射分析。
    语义输入: "${semanticInput}"
    
    请输出 JSON 格式：
    {
      "keywords": ["关键词1 / Keyword 1", "关键词2 / Keyword 2", "关键词3 / Keyword 3", "关键词4 / Keyword 4", "关键词5 / Keyword 5", "关键词6 / Keyword 6", "关键词7 / Keyword 7", "关键词8 / Keyword 8"],
      "gallery": [
        {
          "aepCode": "AEP-XXXX",
          "score": 0.95,
          "progress": "95%",
          "has3DPotential": true,
          "imageKeyword": "用于生成占位图的英文关键词，如 modern minimalist sofa"
        }
      ]
    }
    注意：gallery 数组必须包含正好 6 个元素。
    双语输出要求 (Bilingual Output Requirement)：所有生成的 keywords 必须同时包含中文和英文翻译，格式为 "中文内容 / English translation"。
  `;

  const parts: any[] = [{ text: prompt }];
  
  if (imageBase64) {
    const mimeType = imageBase64.split(';')[0].split(':')[1];
    const data = imageBase64.split(',')[1];
    parts.push({
      inlineData: {
        mimeType,
        data
      }
    });
  }

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: { parts },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          keywords: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          gallery: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                aepCode: { type: Type.STRING },
                score: { type: Type.NUMBER },
                progress: { type: Type.STRING },
                has3DPotential: { type: Type.BOOLEAN },
                imageKeyword: { type: Type.STRING }
              },
              required: ["aepCode", "score", "progress", "has3DPotential", "imageKeyword"]
            }
          }
        },
        required: ["keywords", "gallery"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
}

export async function discoverTrends(keyword: string) {
  const ai = getAI();
  const prompt = `
    Use Google Search to find the latest social media trends specifically on Xiaohongshu (小红书) related to: "${keyword}".
    You can use search queries like "site:xiaohongshu.com ${keyword}" to find relevant posts.
    Return exactly 4 trending topics or items.
    Bilingual Output Requirement: All text fields (title, description, tags) MUST contain both Chinese and English translations, formatted as "中文内容 / English translation".
  `;

  const response = await generateContentWithFallback(prompt, {
    tools: [{ googleSearch: {} }],
    responseMimeType: "application/json",
    responseSchema: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          heat: { type: Type.NUMBER, description: "Trend heat score 0-100" },
          tags: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["title", "description", "heat", "tags"]
      }
    }
  });

  return JSON.parse(response || "[]");
}

export async function predictColorTrend(colorName: string, timeSpan: string) {
  const ai = getAI();
  const prompt = `
    Predict the trend evolution for the color "${colorName}" over the next ${timeSpan}.
    Return an array of 12 integers between 0 and 100 representing the projected popularity score for each time segment.
    Make the curve realistic, with some fluctuation but an overall trend.
  `;

  const response = await generateContentWithFallback(prompt, {
    responseMimeType: "application/json",
    responseSchema: {
      type: Type.ARRAY,
      items: { type: Type.INTEGER }
    }
  });

  return JSON.parse(response || "[]");
}

export async function extractColorTrends(keyword: string) {
  const ai = getAI();
  const prompt = `
    Use Google Search to find the latest color trends in fashion and interior design related to: "${keyword}".
    Return a JSON array of exactly 5 color objects.
    Bilingual Output Requirement: All text fields (name, source) MUST contain both Chinese and English translations, formatted as "中文内容 / English translation".
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            hex: { type: Type.STRING, description: "Hex color code, e.g., #FF0000" },
            name: { type: Type.STRING },
            usage: { type: Type.NUMBER, description: "Usage percentage 0-100" },
            source: { type: Type.STRING, description: "Source of the trend, e.g., Milan Fashion Week" }
          },
          required: ["hex", "name", "usage", "source"]
        }
      }
    }
  });

  return JSON.parse(response.text || "[]");
}

export async function fetchFabricNews() {
  const prompt = `
    Use Google Search to find the 4 latest and most cutting-edge news articles or reports about fabric and material innovations (specifically focusing on 2025-2026 trends) in the furniture/interior design industry.
    Return a JSON array of exactly 4 news objects.
    Bilingual Output Requirement: All text fields (title, source, tags, content) MUST contain both Chinese and English translations, formatted as "中文内容 / English translation".
  `;

  const response = await generateContentWithFallback(prompt, {
    tools: [{ googleSearch: {} }],
    responseMimeType: "application/json",
    responseSchema: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          source: { type: Type.STRING },
          time: { type: Type.STRING, description: "e.g., 2 hours ago" },
          tags: { type: Type.ARRAY, items: { type: Type.STRING } },
          imageSeed: { type: Type.STRING, description: "A single keyword to use for a placeholder image seed, e.g., 'fabric', 'leather'" },
          content: { type: Type.STRING, description: "A detailed summary or the full text of the article for expanded reading." }
        },
        required: ["title", "source", "time", "tags", "imageSeed", "content"]
      }
    }
  });

  return JSON.parse(response || "[]");
}

export async function analyzeMaterial(materialName: string, part: string, imageBase64?: string) {
  const ai = getAI();
  const prompt = `
    深度解构此材质: "${materialName}"。不要只给名字，请分析其‘微观纹理’。
    该面料在 45° 漫反射光下的光泽度是多少？如果将其映射到‘${part}’上，其折痕表现会是怎样的？
    请给出物理参数建议值。
    特别关注：在频繁伸缩下是否容易产生永久性褶皱？AI 将根据其“视觉垂感 (Visual Drape)”和“粗糙度 (Roughness)”参数给出建议。
    Use Google Search to ground your analysis in current real-world data.
    Bilingual Output Requirement: The 'description' field MUST contain both Chinese and English translations, formatted as "中文内容 / English translation".
  `;

  const parts: any[] = [{ text: prompt }];
  
  if (imageBase64) {
    const mimeType = imageBase64.split(';')[0].split(':')[1];
    const data = imageBase64.split(',')[1];
    parts.push({
      inlineData: {
        mimeType,
        data
      }
    });
  }

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: { parts },
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          description: { type: Type.STRING, description: "微观纹理与折痕表现分析" },
          luster: { type: Type.NUMBER, description: "光泽度 0-100" },
          roughness: { type: Type.NUMBER, description: "粗糙度 0-100" },
          drape: { type: Type.NUMBER, description: "视觉垂感 0-100" }
        },
        required: ["description", "luster", "roughness", "drape"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
}

export async function chatWithGemini(message: string, history: {role: string, content: string}[], imageBase64?: string) {
  const ai = getAI();
  const prompt = `
    You are TrendVision AI's Gemini AI Assistant. You help designers understand the latest functional sofa trends.
    Use Google Search to find current real-world data to answer the user's question.
    Bilingual Output Requirement: Your response MUST contain both Chinese and English translations, formatted as "中文内容 / English translation".
    
    Conversation History:
    ${history.map(h => `${h.role === 'user' ? 'User' : 'AI'}: ${h.content}`).join('\n')}
    
    User: ${message}
    AI:
  `;

  const parts: any[] = [{ text: prompt }];
  
  if (imageBase64) {
    const mimeType = imageBase64.split(';')[0].split(':')[1];
    const data = imageBase64.split(',')[1];
    parts.push({
      inlineData: {
        mimeType,
        data
      }
    });
  }

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: { parts },
    config: {
      tools: [{ googleSearch: {} }],
    }
  });

  return response.text || "Sorry, I couldn't generate a response.";
}
export async function generateAIGCPrompt(features: string[]) {
  const ai = getAI();
  const prompt = `
    根据当前的 AEP 特征：[${features.join(' + ')}]，生成一条 Midjourney V6 摄影级指令。
    要求包含：45度俯视视角、室内自然采光、8k 分辨率，并确保 AEP 编码特征被精准视觉化。
    只返回生成的英文提示词，不要包含其他解释性文字。
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: prompt,
  });

  return response.text || "";
}

export async function fetchMarketRadarData(keyword: string = "智能功能沙发") {
  const prompt = `
    Use Google Search to analyze the current market for "${keyword}" (focusing on 2025-2026 trends in the furniture industry, particularly in China).
    Identify top 6 trending keywords or features associated with competitors.
    Return a JSON object with the following structure:
    {
      "keywordData": [
        {
          "id": 1,
          "keyword": "Keyword Name",
          "searchVolume": 12500,
          "growth": "+45%",
          "topCompetitor": "Competitor Name",
          "sentiment": 88,
          "difficulty": 75
        }
      ],
      "marketShareData": [
        { "month": "Oct", "name1": 15, "name2": 20, "name3": 25 },
        { "month": "Nov", "name1": 16, "name2": 21, "name3": 24 },
        { "month": "Dec", "name1": 18, "name2": 22, "name3": 23 },
        { "month": "Jan", "name1": 20, "name2": 23, "name3": 22 },
        { "month": "Feb", "name1": 22, "name2": 24, "name3": 20 },
        { "month": "Mar", "name1": 25, "name2": 25, "name3": 18 }
      ],
      "top3Names": ["name1", "name2", "name3"],
      "sellingPoints": ["Point 1", "Point 2", "Point 3", "Point 4", "Point 5"],
      "sentimentData": [
        { "feature": "Feature 1", "positive": 80, "negative": 20 },
        { "feature": "Feature 2", "positive": 60, "negative": 40 },
        { "feature": "Feature 3", "positive": 90, "negative": 10 },
        { "feature": "Feature 4", "positive": 40, "negative": 60 },
        { "feature": "Feature 5", "positive": 70, "negative": 30 }
      ]
    }
    Bilingual Output Requirement: For 'keyword', 'topCompetitor', 'sellingPoints', and 'feature', provide both Chinese and English, formatted as "中文 / English".
  `;

  const response = await generateContentWithFallback(prompt, {
    tools: [{ googleSearch: {} }],
    responseMimeType: "application/json",
    responseSchema: {
      type: Type.OBJECT,
      properties: {
        keywordData: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.NUMBER },
              keyword: { type: Type.STRING },
              searchVolume: { type: Type.NUMBER },
              growth: { type: Type.STRING },
              topCompetitor: { type: Type.STRING },
              sentiment: { type: Type.NUMBER },
              difficulty: { type: Type.NUMBER }
            },
            required: ["id", "keyword", "searchVolume", "growth", "topCompetitor", "sentiment", "difficulty"]
          }
        },
        marketShareData: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              month: { type: Type.STRING },
              name1: { type: Type.NUMBER },
              name2: { type: Type.NUMBER },
              name3: { type: Type.NUMBER }
            },
            required: ["month", "name1", "name2", "name3"]
          }
        },
        top3Names: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        },
        sellingPoints: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        },
        sentimentData: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              feature: { type: Type.STRING },
              positive: { type: Type.NUMBER },
              negative: { type: Type.NUMBER }
            },
            required: ["feature", "positive", "negative"]
          }
        }
      },
      required: ["keywordData", "marketShareData", "top3Names", "sellingPoints", "sentimentData"]
    }
  });

  return JSON.parse(response || "{}");
}

export async function getAestheticCombinations(query: string) {
  const ai = getAI();
  const prompt = `
    Based on the design intent: "${query}", use Google Search to find the top 3 most popular aesthetic combinations for modern sofas.
    Bilingual Output Requirement: The 'name' field MUST contain both Chinese and English translations, formatted as "中文内容 / English translation".
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: "Combination name, e.g., 意式极简 + 大炮形扶手 + 悬浮底座" },
            score: { type: Type.NUMBER, description: "Match score 0-100" }
          },
          required: ["name", "score"]
        }
      }
    }
  });

  return JSON.parse(response.text || "[]");
}
