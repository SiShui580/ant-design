// 里程碑组件的工具函数
export const calculateProgress = (milestones: any[]) => {
  // 计算总进度
  const total = milestones.length;
  const completed = milestones.filter((milestone) => milestone.completed).length;
  return Math.round((completed / total) * 100);
};