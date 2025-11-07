import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import { Input, TextArea, Button, AIQA, message } from './components';

const App: React.FC = () => {
  const [qaVisible, setQaVisible] = useState(false);
  const [correctionResult, setCorrectionResult] = useState<any>(null);

  // Test AI code real-time error correction for Input
  const handleInputCorrection = (correction: any) => {
    setCorrectionResult(correction);
    message.info('AI代码纠错建议已生成');
  };

  // Test AI code real-time error correction for TextArea
  const handleTextAreaCorrection = (correction: any) => {
    setCorrectionResult(correction);
    message.info('AI代码纠错建议已生成');
  };

  return (
    <div style={{ padding: 20, maxWidth: 800, margin: '0 auto' }}>
      <h1>Ant Design AI 功能测试</h1>

      <div style={{ marginBottom: 30 }}>
        <h2>1. AI 代码实时纠错 - Input</h2>
        <Input
          aiErrorCorrection
          onAiErrorCorrection={handleInputCorrection}
          placeholder="输入包含错误的代码，例如：console.log('errror');"
          style={{ width: '100%', marginBottom: 10 }}
        />
      </div>

      <div style={{ marginBottom: 30 }}>
        <h2>2. AI 代码实时纠错 - TextArea</h2>
        <TextArea
          aiErrorCorrection
          onAiErrorCorrection={handleTextAreaCorrection}
          placeholder="输入包含错误的代码，例如：function test() { return 'errror'; }"
          rows={4}
          style={{ width: '100%', marginBottom: 10 }}
        />
      </div>

      {correctionResult && (
        <div style={{ marginBottom: 30, padding: 15, border: '1px solid #1890ff', borderRadius: 4 }}>
          <h3>AI 纠错结果：</h3>
          <p><strong>原始内容：</strong>{correctionResult.original}</p>
          <p><strong>纠正后：</strong>{correctionResult.corrected}</p>
          {correctionResult.errors.length > 0 && (
            <div>
              <strong>错误信息：</strong>
              <ul>
                {correctionResult.errors.map((error: any, index: number) => (
                  <li key={index}>{error.message}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      <div style={{ marginBottom: 30 }}>
        <h2>3. 交互式学习问答弹窗</h2>
        <Button type="primary" onClick={() => setQaVisible(true)}>
          打开AI问答窗口
        </Button>
      </div>

      <AIQA
        visible={qaVisible}
        onClose={() => setQaVisible(false)}
        title="AI 学习助手"
        initialQuestion="什么是React？"
      />

      <div style={{ marginBottom: 30 }}>
        <h2>4. 智能技能测评引擎</h2>
        <Button type="default" onClick={() => message.info('智能技能测评功能将在后续版本中实现')}>
          开始技能测评
        </Button>
      </div>

      <div style={{ marginBottom: 30 }}>
        <h2>5. 个性化习题推送</h2>
        <Button type="default" onClick={() => message.info('个性化习题推送功能将在后续版本中实现')}>
          获取个性化习题
        </Button>
      </div>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(<App />);