import React from 'react';
import { Card, Steps, Progress } from 'antd';

interface Milestone {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  progress: number;
  date?: string;
}

interface MilestoneProps {
  milestones: Milestone[];
  current?: number;
}

const Milestone: React.FC<MilestoneProps> = ({ milestones, current = 0 }) => {
  return (
    <Card title="学习里程碑">
      <Steps current={current} direction="vertical" size="large">
        {milestones.map((milestone, index) => (
          <Steps.Step
            key={milestone.id}
            title={milestone.title}
            description={
              <div>
                <p>{milestone.description}</p>
                <div style={{ margin: '10px 0' }}>
                  <Progress
                    percent={milestone.progress}
                    size="small"
                    status={milestone.completed ? 'success' : 'active'}
                  />
                </div>
                {milestone.date && <p style={{ color: '#999', fontSize: '12px' }}>{milestone.date}</p>}
              </div>
            }
            status={index === current ? 'process' : milestone.completed ? 'finish' : 'wait'}
          />
        ))}
      </Steps>
    </Card>
  );
};

export default Milestone;