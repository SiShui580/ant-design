import React, { useState } from 'react';
import { AIComponentRecommend, CodeGenerator } from '../components';

const AITest: React.FC = () => {
  const [selectedComponent, setSelectedComponent] = useState<any>(null);

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '30px' }}>AI 组件智能推荐与代码生成测试</h1>
      <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
        <div style={{ flex: 1 }}>
          <AIComponentRecommend onComponentSelect={setSelectedComponent} />
        </div>
        <div style={{ flex: 1 }}>
          <CodeGenerator component={selectedComponent} />
        </div>
      </div>
    </div>
  );
};

export default AITest;