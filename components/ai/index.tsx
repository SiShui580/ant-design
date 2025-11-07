import React from 'react';
import { Card, Input, List, Button, Tag } from 'antd';
import { SearchOutlined, CodeOutlined } from '@ant-design/icons';

// 模拟组件数据
const mockComponents = [
  { id: 1, name: 'Button', description: '按钮组件，用于触发操作', category: '通用', usage: 1000000 },
  { id: 2, name: 'Input', description: '输入框组件，用于用户输入', category: '通用', usage: 950000 },
  { id: 3, name: 'Card', description: '卡片组件，用于展示信息', category: '布局', usage: 900000 },
  { id: 4, name: 'Modal', description: '模态框组件，用于弹出层', category: '反馈', usage: 850000 },
  { id: 5, name: 'Table', description: '表格组件，用于展示数据', category: '数据展示', usage: 800000 },
];

interface AIComponentRecommendProps {
  onComponentSelect?: (component: any) => void;
}

const AIComponentRecommend: React.FC<AIComponentRecommendProps> = ({ onComponentSelect }) => {
  const [searchText, setSearchText] = React.useState('');
  const [recommendedComponents, setRecommendedComponents] = React.useState(mockComponents);

  // 模拟AI推荐算法
  const handleSearch = (value: string) => {
    setSearchText(value);
    if (!value) {
      setRecommendedComponents(mockComponents);
      return;
    }
    const filtered = mockComponents.filter(component => 
      component.name.toLowerCase().includes(value.toLowerCase()) ||
      component.description.toLowerCase().includes(value.toLowerCase()) ||
      component.category.toLowerCase().includes(value.toLowerCase())
    );
    setRecommendedComponents(filtered);
  };

  return (
    <Card title="AI 组件智能推荐" bordered={false} style={{ width: '100%' }}>
      <Input
        placeholder="搜索组件名称、描述或分类"
        prefix={<SearchOutlined />}
        onChange={(e) => handleSearch(e.target.value)}
        style={{ marginBottom: 16 }}
      />
      <List
        dataSource={recommendedComponents}
        renderItem={(component) => (
          <List.Item
            key={component.id}
            actions={[
              <Button
                type="primary"
                icon={<CodeOutlined />}
                size="small"
                onClick={() => onComponentSelect?.(component)}
              >
                生成代码
              </Button>
            ]}
          >
            <List.Item.Meta
              title={
                <div>
                  {component.name}
                  <Tag color="blue" style={{ marginLeft: 8 }}>{component.category}</Tag>
                </div>
              }
              description={component.description}
            />
            <div style={{ color: '#999', fontSize: 12 }}>使用量: {component.usage.toLocaleString()}</div>
          </List.Item>
        )}
      />
    </Card>
  );
};

export default AIComponentRecommend;