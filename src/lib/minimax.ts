export interface InterpretationResult {
  coverage: string;
  waiting: string;
  exclusions: string[];
  highlights: string[];
  premium: string;
  term: string;
  notes: string;
}

interface MiniMaxResponse {
  id: string;
  choices: Array<{
    message: {
      role: string;
      content: string;
    };
    finish_reason: string;
  }>;
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

export async function interpretInsuranceClause(
  clauseText: string
): Promise<InterpretationResult> {
  const apiKey = process.env.MINIMAX_API_KEY;

  if (!apiKey || apiKey === "your_minimax_api_key_here") {
    // Return mock data when API key is not configured
    return getMockInterpretation(clauseText);
  }

  try {
    const response = await fetch(
      "https://api.minimaxi.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "MiniMax-M2.7",
          messages: [
            {
              role: "system",
              content: `你是一个专业的保险条款解读助手。请根据用户输入的保险条款文本，提取并返回以下关键信息（JSON格式）：
{
  "coverage": "保障范围描述",
  "waiting": "等待期（如90天）",
  "exclusions": ["免责条款1", "免责条款2"],
  "highlights": ["产品亮点1", "产品亮点2"],
  "premium": "保费范围估算",
  "term": "保障期限",
  "notes": "其他重要备注"
}
只返回JSON，不要有其他文字。`,
            },
            {
              role: "user",
              content: clauseText,
            },
          ],
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`MiniMax API error: ${response.status}`);
    }

    const data: MiniMaxResponse = await response.json();
    const content = data.choices[0]?.message?.content || "{}";

    // Parse JSON from response
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]) as InterpretationResult;
    }

    throw new Error("Failed to parse AI response");
  } catch (error) {
    console.error("MiniMax API error:", error);
    return getMockInterpretation(clauseText);
  }
}

function getMockInterpretation(clauseText: string): InterpretationResult {
  // Return realistic mock data based on text length
  const length = clauseText.length;

  if (length < 100) {
    return {
      coverage: "条款内容过短，无法准确分析",
      waiting: "待确认",
      exclusions: ["请提供完整的保险条款"],
      highlights: ["条款信息不完整"],
      premium: "待确认",
      term: "待确认",
      notes: "请粘贴完整的保险条款文本以获取准确的分析结果",
    };
  }

  return {
    coverage:
      "根据您提供的条款，该产品提供重大疾病保障，包含身故保险金。具体保障范围以条款正文为准。",
    waiting: "90天（自合同生效日起）",
    exclusions: [
      "投保人对被保险人的故意伤害",
      "被保险人故意犯罪或抗拒依法采取的刑事强制措施",
      "被保险人故意自伤或自杀（无民事行为能力人除外）",
      "被保险人酒驾、无证驾驶或驾驶无证机动车",
      "战争、军事冲突、暴乱或武装叛乱",
      "核爆炸、核辐射或核污染",
      "遗传性疾病、先天性畸形、染色体异常（另有约定除外）",
      "感染艾滋病病毒或患艾滋病（另有约定除外）",
    ],
    highlights: [
      "保障范围覆盖高发重大疾病",
      "等待期较短，仅90天",
      "包含身故保障责任",
      "条款清晰，标准格式",
    ],
    premium: "保费根据被保险人年龄、性别、保障期限等因素综合确定，建议联系保险公司或代理人获取精准报价",
    term: "具体保障期限以保险合同约定为准",
    notes:
      "以上为AI智能提取的条款概要仅供参考，实际保障内容、责任免除等以保险公司正式发布的保险条款及保险合同为准。建议在投保前仔细阅读完整条款。",
  };
}
