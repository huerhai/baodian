"use client";

import { useState } from "react";

interface InsuranceInputProps {
  onSubmit: (text: string) => void;
  isLoading: boolean;
}

export default function InsuranceInput({
  onSubmit,
  isLoading,
}: InsuranceInputProps) {
  const [text, setText] = useState("");

  const handleSubmit = () => {
    if (text.trim().length < 20) {
      alert("条款内容太短，请至少输入20个字符");
      return;
    }
    onSubmit(text.trim());
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && e.ctrlKey) {
      handleSubmit();
    }
  };

  const handleClear = () => {
    setText("");
  };

  const handleSample = () => {
    setText(`平安福满分重大疾病保险条款

第一条 保险合同的构成
本保险合同由保险条款、保险单、投保单、和批单组成，凡涉及本保险合同的约定，均应采用书面形式。

第二条 被保险人范围
凡出生满28日至60周岁，身体健康者均可作为被保险人。

第三条 保险期间
本合同的保险期间为至被保险人70周岁后的首个保单周年日。

第四条 保障范围
一、重大疾病保险金
被保险人于本合同生效（或最后复效）之日起90天后，首次发病并经医院确诊初次患本合同约定的120种重大疾病，本公司按基本保险金额给付重大疾病保险金。
二、轻症疾病保险金
被保险人于本合同生效（或最后复效）之日起90天后，首次发病并经医院确诊初次患本合同约定的60种轻症疾病，本公司按基本保险金额的30%给付轻症疾病保险金。
三、身故保险金
被保险人身故，本公司按基本保险金额给付身故保险金。

第五条 责任免除
因下列情形之一，导致被保险人发生疾病、达到疾病状态或进行手术的，本公司不承担给付保险金的责任：
一、投保人对被保险人的故意杀害、故意伤害；
二、被保险人故意犯罪或抗拒依法采取的刑事强制措施；
三、被保险人故意自伤或自杀，但被保险人自杀时为无民事行为能力人的除外；
四、被保险人酒驾、无证驾驶或驾驶无证机动车；
五、战争、军事冲突、暴乱或武装叛乱；
六、核爆炸、核辐射或核污染。

第六条 保费缴纳
本合同的首期保费为人民币5000元，缴费方式为年缴，缴费期间为至被保险人70周岁。`);
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900">粘贴保险条款</h3>
          <p className="text-sm text-gray-500 mt-1">
            将保险条款文本粘贴到下方，AI将为您智能解读
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleSample}
            className="btn-secondary text-sm py-2 px-3"
            type="button"
          >
            填入示例
          </button>
          <button
            onClick={handleClear}
            className="text-sm text-gray-400 hover:text-gray-600 px-2 py-2"
            type="button"
          >
            清空
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="请在此粘贴完整的保险条款文本...

例如：
- 平安福满分重大疾病保险条款
- 太平洋金佑人生重大疾病保险条款
...

支持 Ctrl+Enter 快捷提交"
          className="textarea-field h-64"
          disabled={isLoading}
        />

        <div className="flex items-center justify-between">
          <p className="text-xs text-gray-400">
            {text.length} 字符 · 建议至少输入200字以获得更准确的分析
          </p>
          <button
            onClick={handleSubmit}
            disabled={isLoading || text.trim().length < 20}
            className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <svg
                  className="animate-spin w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                AI解读中...
              </>
            ) : (
              <>
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
                AI智能解读
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
