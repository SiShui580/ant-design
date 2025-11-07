import React, { useState, useEffect } from 'react';
import { Card, Switch, Tree, Button, Form, Input, Select, Space, Divider } from '../index';
import type { FormInstance } from '../form';


interface PermissionConfig {
  [component: string]: {
    enabled: boolean;
    [key: string]: any;
  };
}

interface PermissionTemplate {
  id: string;
  name: string;
  description: string;
  permissions: PermissionConfig;
  tenantId: string;
}

interface PermissionConfigPanelProps {
  form: FormInstance;
  onSave: (config: PermissionTemplate) => void;
  tenantId?: string;
}

const PermissionConfigPanel: React.FC<PermissionConfigPanelProps> = ({ form, onSave, tenantId = 'default' }) => {
  const [templates, setTemplates] = useState<PermissionTemplate[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [loading, setLoading] = useState(false);

  // Mock component tree data
  const componentTreeData = [
    {
      title: 'Form',
      key: 'Form',
      children: [
        { title: 'Form.Item', key: 'Form.Item' },
        { title: 'Form.List', key: 'Form.List' },
        { title: 'Form.ErrorList', key: 'Form.ErrorList' }
      ]
    },
    {
      title: 'Table',
      key: 'Table',
      children: [
        { title: 'Table.Column', key: 'Table.Column' },
        { title: 'Table.Pagination', key: 'Table.Pagination' }
      ]
    },
    {
      title: 'Button',
      key: 'Button'
    },
    {
      title: 'Modal',
      key: 'Modal'
    },
    {
      title: 'Menu',
      key: 'Menu',
      children: [
        { title: 'Menu.Item', key: 'Menu.Item' },
        { title: 'Menu.SubMenu', key: 'Menu.SubMenu' }
      ]
    },
    {
      title: 'Input',
      key: 'Input'
    },
    {
      title: 'Select',
      key: 'Select'
    },
    {
      title: 'Card',
      key: 'Card'
    }
  ];

  useEffect(() => {
    fetchTemplates();
  }, [tenantId]);

  const fetchTemplates = async () => {
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:3001/api/permission-templates?tenantId=${tenantId}`);
      const data = await response.json();
      setTemplates(data);
    } catch (error) {
      console.error('Failed to fetch permission templates:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTemplateChange = (value: string) => {
    setSelectedTemplate(value);
    const template = templates.find(t => t.id === value);
    if (template) {
      form.setFieldsValue({
        name: template.name,
        description: template.description,
        permissions: template.permissions
      });
    }
  };

  const handleSave = () => {
    form.validateFields().then(values => {
      const config: PermissionTemplate = {
        id: selectedTemplate || `template-${Date.now()}`,
        ...values,
        tenantId
      };
      onSave(config);
    });
  };

  const handleComponentToggle = (componentKey: string, enabled: boolean) => {
    form.setFieldValue(`permissions.${componentKey}.enabled`, enabled);
  };

  return (
    <Card title="Component Permission Configuration" bordered={false} style={{ width: '100%' }}>
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="Template Name"
            rules={[{ required: true, message: 'Please enter template name' }]}
          >
            <Input placeholder="Enter template name" />
          </Form.Item>

          <Form.Item name="description" label="Description">
            <Input.TextArea placeholder="Enter template description" rows={3} />
          </Form.Item>

          <Form.Item label="Select Template">
            <Select
              placeholder="Choose an existing template"
              value={selectedTemplate}
              onChange={handleTemplateChange}
              style={{ width: 300 }}
              loading={loading}
            >
              {templates.map(template => (
                <Select.Option key={template.id} value={template.id}>
                  {template.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Divider>Component Permissions</Divider>

          <Tree
            treeData={componentTreeData}
            defaultExpandAll
            titleRender={(node: any) => {
              const componentKey = node.key as string;
              const isEnabled = form.getFieldValue(`permissions.${componentKey}.enabled`) || false;
              
              return (
                <Space>
                  <span>{node.title}</span>
                  <Switch
                    checked={isEnabled}
                    onChange={(checked) => handleComponentToggle(componentKey, checked)}
                  />
                </Space>
              );
            }}
          />
        </Form>

        <div style={{ textAlign: 'right' }}>
          <Button type="primary" onClick={handleSave}>
            Save Permission Configuration
          </Button>
        </div>
      </Space>
    </Card>
  );
};

export default PermissionConfigPanel;