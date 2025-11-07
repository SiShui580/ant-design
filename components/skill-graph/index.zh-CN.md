# SkillGraph 技能图谱

技能图谱可视化组件，用于展示技能之间的关系和层次结构。

## 何时使用

- 当需要展示技能之间的依赖关系时
- 当需要可视化技能的层次结构时
- 当需要展示用户的技能掌握情况时

## 基本用法

```tsx
import React from 'react';
import SkillGraph from 'antd/es/skill-graph';

const data = {
  nodes: [
    { id: '1', name: 'HTML', level: 1, category: '前端基础' },
    { id: '2', name: 'CSS', level: 1, category: '前端基础' },
    { id: '3', name: 'JavaScript', level: 1, category: '前端基础' },
    { id: '4', name: 'React', level: 2, category: '前端框架' },
    { id: '5', name: 'Vue', level: 2, category: '前端框架' },
  ],
  edges: [
    { source: '1', target: '4', relationship: '基础' },
    { source: '2', target: '4', relationship: '基础' },
    { source: '3', target: '4', relationship: '基础' },
    { source: '1', target: '5', relationship: '基础' },
    { source: '2', target: '5', relationship: '基础' },
    { source: '3', target: '5', relationship: '基础' },
  ],
};

const App: React.FC = () => {
  return <SkillGraph data={data} width={800} height={600} />;
};

export default App;
```

## API

### SkillGraphProps

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| data | 技能图谱数据 | `{ nodes: SkillNode[]; edges: SkillEdge[] }` | - |
| width | 图谱宽度 | `number` | 800 |
| height | 图谱高度 | `number` | 600 |

### SkillNode

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| id | 节点唯一标识 | `string` | - |
| name | 节点名称 | `string` | - |
| level | 节点层级 | `number` | - |
| category | 节点分类 | `string` | - |

### SkillEdge

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| source | 源节点ID | `string` | - |
| target | 目标节点ID | `string` | - |
| relationship | 关系类型 | `string` | - |