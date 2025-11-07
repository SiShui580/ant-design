import React from 'react';
import { Card, Tabs, Button, Space, message } from 'antd';
import { CopyOutlined, DownloadOutlined } from '@ant-design/icons';
import copy from 'copy-to-clipboard';

const { TabPane } = Tabs;

interface CodeGeneratorProps {
  component?: any;
}

const CodeGenerator: React.FC<CodeGeneratorProps> = ({ component }) => {
  const [activeTab, setActiveTab] = React.useState('basic');

  if (!component) {
    return (
      <Card title="代码片段生成" bordered={false} style={{ width: '100%' }}>
        <div style={{ textAlign: 'center', padding: '40px 0', color: '#999' }}>
          请选择一个组件以生成代码
        </div>
      </Card>
    );
  }

  // 生成不同类型的代码
  const generateCode = (type: string) => {
    switch (component.name) {
      case 'Button':
        return generateButtonCode(type);
      case 'Input':
        return generateInputCode(type);
      case 'Card':
        return generateCardCode(type);
      case 'Modal':
        return generateModalCode(type);
      case 'Table':
        return generateTableCode(type);
      default:
        return `// ${component.name} 组件代码`;
    }
  };

  // 生成Button代码
  const generateButtonCode = (type: string) => {
    switch (type) {
      case 'basic':
        return `import { Button } from 'antd';

const App = () => (
  <Button type="primary">
    ${component.name}
  </Button>
);

export default App;`;
      case 'advanced':
        return `import { Button } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

const App = () => (
  <Space direction="vertical">
    <Button type="primary">Primary Button</Button>
    <Button>Default Button</Button>
    <Button type="dashed">Dashed Button</Button>
    <Button type="text">Text Button</Button>
    <Button type="link" icon={<SearchOutlined />}>
      Link Button
    </Button>
  </Space>
);

export default App;`;
      case 'tsx':
        return `import { Button } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

const App: React.FC = () => (
  <Space direction="vertical">
    <Button type="primary">Primary Button</Button>
    <Button>Default Button</Button>
    <Button type="dashed">Dashed Button</Button>
    <Button type="text">Text Button</Button>
    <Button type="link" icon={<SearchOutlined />}>
      Link Button
    </Button>
  </Space>
);

export default App;`;
      default:
        return '';
    }
  };

  // 生成Input代码
  const generateInputCode = (type: string) => {
    switch (type) {
      case 'basic':
        return `import { Input } from 'antd';

const App = () => (
  <Input placeholder="Basic usage" />
);

export default App;`;
      case 'advanced':
        return `import { Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

const App = () => (
  <Space direction="vertical" style={{ width: '100%' }}>
    <Input placeholder="Basic usage" />
    <Input prefix={<SearchOutlined />} placeholder="With prefix icon" />
    <Input.TextArea rows={4} placeholder="Textarea" />
    <Input.Password placeholder="Password" />
  </Space>
);

export default App;`;
      case 'tsx':
        return `import { Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

const App: React.FC = () => (
  <Space direction="vertical" style={{ width: '100%' }}>
    <Input placeholder="Basic usage" />
    <Input prefix={<SearchOutlined />} placeholder="With prefix icon" />
    <Input.TextArea rows={4} placeholder="Textarea" />
    <Input.Password placeholder="Password" />
  </Space>
);

export default App;`;
      default:
        return '';
    }
  };

  // 生成Card代码
  const generateCardCode = (type: string) => {
    switch (type) {
      case 'basic':
        return `import { Card } from 'antd';

const App = () => (
  <Card title="Card title" bordered={false}>
    Card content
  </Card>
);

export default App;`;
      case 'advanced':
        return `import { Card, Button } from 'antd';
import { EditOutlined, EllipsisOutlined, SettingOutlined } from '@ant-design/icons';

const App = () => {
  const cardActions = [
    <Button key="edit" icon={<EditOutlined />} type="text">
      Edit
    </Button>,
    <Button key="setting" icon={<SettingOutlined />} type="text">
      Setting
    </Button>,
    <Button key="ellipsis" icon={<EllipsisOutlined />} type="text" />
  ];

  return (
    <Card
      title="Card title"
      bordered={false}
      extra={<a href="#">More</a>}
      actions={cardActions}
    >
      <p>Card content</p>
      <p>Card content</p>
      <p>Card content</p>
    </Card>
  );
};

export default App;`;
      case 'tsx':
        return `import { Card, Button } from 'antd';
import { EditOutlined, EllipsisOutlined, SettingOutlined } from '@ant-design/icons';

const App: React.FC = () => {
  const cardActions = [
    <Button key="edit" icon={<EditOutlined />} type="text">
      Edit
    </Button>,
    <Button key="setting" icon={<SettingOutlined />} type="text">
      Setting
    </Button>,
    <Button key="ellipsis" icon={<EllipsisOutlined />} type="text" />
  ];

  return (
    <Card
      title="Card title"
      bordered={false}
      extra={<a href="#">More</a>}
      actions={cardActions}
    >
      <p>Card content</p>
      <p>Card content</p>
      <p>Card content</p>
    </Card>
  );
};

export default App;`;
      default:
        return '';
    }
  };

  // 生成Modal代码
  const generateModalCode = (type: string) => {
    switch (type) {
      case 'basic':
        return `import { Button, Modal } from 'antd';
import { ExclamationCircleOutlined } from '@ant-design/icons';

const { confirm } = Modal;

const App = () => {
  const showConfirm = () => {
    confirm({
      title: 'Do you Want to delete these items?',
      icon: <ExclamationCircleOutlined />,
      content: 'Some descriptions',
      onOk() {
        console.log('OK');
      },
      onCancel() {
        console.log('Cancel');
      },
    });
  };

  return (
    <Button type="primary" onClick={showConfirm}>
      Open Confirm Modal
    </Button>
  );
};

export default App;`;
      case 'advanced':
        return `import { useState } from 'react';
import { Button, Modal, Form, Input } from 'antd';

const App = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleOk = () => {
    setIsModalVisible(false);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  return (
    <>
      <Button type="primary" onClick={showModal}>
        Open Modal
      </Button>
      <Modal
        title="Basic Modal"
        visible={isModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <Form layout="vertical">
          <Form.Item label="Name" name="name">
            <Input placeholder="Enter your name" />
          </Form.Item>
          <Form.Item label="Email" name="email">
            <Input placeholder="Enter your email" />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default App;`;
      case 'tsx':
        return `import { useState } from 'react';
import { Button, Modal, Form, Input } from 'antd';

interface FormData {
  name: string;
  email: string;
}

const App: React.FC = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm<FormData>();

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleOk = () => {
    form.validateFields().then(values => {
      console.log('Form values:', values);
      setIsModalVisible(false);
      form.resetFields();
    });
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    form.resetFields();
  };

  return (
    <>
      <Button type="primary" onClick={showModal}>
        Open Modal
      </Button>
      <Modal
        title="Basic Modal"
        visible={isModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <Form<FormData> form={form} layout="vertical">
          <Form.Item<FormData> label="Name" name="name" rules={[{ required: true, message: 'Please enter your name' }]}>
            <Input placeholder="Enter your name" />
          </Form.Item>
          <Form.Item<FormData> label="Email" name="email" rules={[{ required: true, type: 'email', message: 'Please enter a valid email' }]}>
            <Input placeholder="Enter your email" />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default App;`;
      default:
        return '';
    }
  };

  // 生成Table代码
  const generateTableCode = (type: string) => {
    switch (type) {
      case 'basic':
        return `import { Table } from 'antd';

const columns = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Age', dataIndex: 'age', key: 'age' },
  { title: 'Address', dataIndex: 'address', key: 'address' },
];

const data = [
  { key: '1', name: 'John Brown', age: 32, address: 'New York No. 1 Lake Park' },
  { key: '2', name: 'Jim Green', age: 42, address: 'London No. 1 Lake Park' },
  { key: '3', name: 'Joe Black', age: 32, address: 'Sydney No. 1 Lake Park' },
];

const App = () => <Table columns={columns} dataSource={data} />;

export default App;`;
      case 'advanced':
        return `import { Table, Button, Space } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';

const columns = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Age', dataIndex: 'age', key: 'age' },
  { title: 'Address', dataIndex: 'address', key: 'address' },
  { 
    title: 'Action', 
    key: 'action', 
    render: (_, record) => (
      <Space size="middle">
        <Button type="text" icon={<EditOutlined />}>Edit</Button>
        <Button type="text" icon={<DeleteOutlined />} danger>Delete</Button>
      </Space>
    )
  },
];

const data = [
  { key: '1', name: 'John Brown', age: 32, address: 'New York No. 1 Lake Park' },
  { key: '2', name: 'Jim Green', age: 42, address: 'London No. 1 Lake Park' },
  { key: '3', name: 'Joe Black', age: 32, address: 'Sydney No. 1 Lake Park' },
];

const App = () => <Table columns={columns} dataSource={data} pagination={{ pageSize: 5 }} />;

export default App;`;
      case 'tsx':
        return `import { Table, Button, Space } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';

interface TableData {
  key: string;
  name: string;
  age: number;
  address: string;
}

const columns = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Age', dataIndex: 'age', key: 'age' },
  { title: 'Address', dataIndex: 'address', key: 'address' },
  { 
    title: 'Action', 
    key: 'action', 
    render: (_, record: TableData) => (
      <Space size="middle">
        <Button type="text" icon={<EditOutlined />} onClick={() => handleEdit(record)}>Edit</Button>
        <Button type="text" icon={<DeleteOutlined />} danger onClick={() => handleDelete(record)}>Delete</Button>
      </Space>
    )
  },
];

const data: TableData[] = [
  { key: '1', name: 'John Brown', age: 32, address: 'New York No. 1 Lake Park' },
  { key: '2', name: 'Jim Green', age: 42, address: 'London No. 1 Lake Park' },
  { key: '3', name: 'Joe Black', age: 32, address: 'Sydney No. 1 Lake Park' },
];

const App: React.FC = () => {
  const handleEdit = (record: TableData) => {
    console.log('Edit:', record);
  };

  const handleDelete = (record: TableData) => {
    console.log('Delete:', record);
  };

  return <Table columns={columns} dataSource={data} pagination={{ pageSize: 5 }} />;
};

export default App;`;
      default:
        return '';
    }
  };

  // 复制代码到剪贴板
  const handleCopyCode = () => {
    const code = generateCode(activeTab);
    copy(code);
    message.success('代码已复制到剪贴板');
  };

  // 下载代码文件
  const handleDownloadCode = () => {
    const code = generateCode(activeTab);
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${component.name}-${activeTab}.tsx`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Card title="代码片段生成" bordered={false} style={{ width: '100%' }}>
      <div style={{ marginBottom: 16 }}>
        <Space>
          <Button
            type="primary"
            icon={<CopyOutlined />}
            onClick={handleCopyCode}
          >
            复制代码
          </Button>
          <Button
            icon={<DownloadOutlined />}
            onClick={handleDownloadCode}
          >
            下载代码
          </Button>
        </Space>
      </div>
      <Tabs activeKey={activeTab} onChange={setActiveTab}>
        <TabPane tab="基础用法" key="basic">
          <pre style={{ backgroundColor: '#f6f8fa', padding: 16, borderRadius: 4, overflowX: 'auto' }}>
            <code>{generateCode('basic')}</code>
          </pre>
        </TabPane>
        <TabPane tab="高级用法" key="advanced">
          <pre style={{ backgroundColor: '#f6f8fa', padding: 16, borderRadius: 4, overflowX: 'auto' }}>
            <code>{generateCode('advanced')}</code>
          </pre>
        </TabPane>
        <TabPane tab="TypeScript" key="tsx">
          <pre style={{ backgroundColor: '#f6f8fa', padding: 16, borderRadius: 4, overflowX: 'auto' }}>
            <code>{generateCode('tsx')}</code>
          </pre>
        </TabPane>
      </Tabs>
    </Card>
  );
};

export default CodeGenerator;