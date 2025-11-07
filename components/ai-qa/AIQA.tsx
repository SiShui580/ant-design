import React, { useState, useEffect } from 'react';
import { Modal, Input, Button, List, message } from 'antd';
import { SendOutlined, LoadingOutlined } from '@ant-design/icons';

interface AIQAProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  initialQuestion?: string;
}

interface Message {
  id: number;
  content: string;
  isUser: boolean;
  timestamp: Date;
}

const AIQA: React.FC<AIQAProps> = ({ visible, onClose, title = 'AI 学习问答', initialQuestion }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);

  // Add initial question if provided
  useEffect(() => {
    if (visible && initialQuestion) {
      const initialMessage: Message = {
        id: 1,
        content: initialQuestion,
        isUser: true,
        timestamp: new Date(),
      };
      setMessages([initialMessage]);
      // Simulate AI response
      setTimeout(() => {
        const aiResponse: Message = {
          id: 2,
          content: `这是关于 "${initialQuestion}" 的AI回答示例。在实际应用中，这里会调用真实的AI API来获取回答。`,
          isUser: false,
          timestamp: new Date(),
        };
        setMessages([initialMessage, aiResponse]);
      }, 1000);
    }
  }, [visible, initialQuestion]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      content: inputValue,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputValue('');
    setLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: messages.length + 2,
        content: `这是关于 "${inputValue}" 的AI回答示例。在实际应用中，这里会调用真实的AI API来获取回答。`,
        isUser: false,
        timestamp: new Date(),
      };
      setMessages([...messages, userMessage, aiResponse]);
      setLoading(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !loading) {
      handleSend();
    }
  };

  return (
    <Modal
      title={title}
      visible={visible}
      onCancel={onClose}
      footer={null}
      width={600}
    >
      <div style={{ height: 400, overflowY: 'auto', marginBottom: 20 }}>
        <List
          dataSource={messages}
          renderItem={(item) => (
            <List.Item
              style={{
                textAlign: item.isUser ? 'right' : 'left',
                marginBottom: 10,
              }}
            >
              <div
                style={{
                  display: 'inline-block',
                  padding: 10 15,
                  borderRadius: 15,
                  backgroundColor: item.isUser ? '#1890ff' : '#f0f0f0',
                  color: item.isUser ? '#fff' : '#000',
                  maxWidth: '70%',
                }}
              >
                {item.content}
              </div>
            </List.Item>
          )}
        />
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        <Input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="输入你的问题..."
          disabled={loading}
        />
        <Button
          type="primary"
          icon={loading ? <LoadingOutlined spin /> : <SendOutlined />}
          onClick={handleSend}
          disabled={loading || !inputValue.trim()}
        >
          {loading ? '发送中' : '发送'}
        </Button>
      </div>
    </Modal>
  );
};

export default AIQA;