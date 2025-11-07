import React, { useState, useEffect } from 'react';
import { Card, Form, Input, ColorPicker, Slider, Button, Space, Divider, Select } from '../index';
import type { FormInstance } from '../form';
import { DesignTokenContext } from '../theme/context';
import theme from '../theme';
const { defaultAlgorithm, darkAlgorithm, compactAlgorithm } = theme;

interface ThemeConfig {
  id: string;
  name: string;
  config: {
    token: {
      colorPrimary: string;
      colorSuccess: string;
      colorWarning: string;
      colorError: string;
      fontSize: number;
      [key: string]: any;
    };
    algorithm: 'default' | 'dark' | 'compact';
  };
  tenantId: string;
}

interface ThemeCustomizationPanelProps {
  form: FormInstance;
  onSave: (config: ThemeConfig) => void;
  tenantId?: string;
}

const ThemeCustomizationPanel: React.FC<ThemeCustomizationPanelProps> = ({ form, onSave, tenantId = 'default' }) => {
  const [themes, setThemes] = useState<ThemeConfig[]>([]);
  const [selectedTheme, setSelectedTheme] = useState<string>('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchThemes();
  }, [tenantId]);

  const fetchThemes = async () => {
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:3001/api/theme-configs?tenantId=${tenantId}`);
      const data = await response.json();
      setThemes(data);
    } catch (error) {
      console.error('Failed to fetch theme configurations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleThemeChange = (value: string) => {
    setSelectedTheme(value);
    const theme = themes.find(t => t.id === value);
    if (theme) {
      form.setFieldsValue({
        name: theme.name,
        token: theme.config.token,
        algorithm: theme.config.algorithm
      });
    }
  };

  const handleSave = () => {
    form.validateFields().then(values => {
      const config: ThemeConfig = {
        id: selectedTheme || `theme-${Date.now()}`,
        name: values.name,
        config: {
          token: values.token,
          algorithm: values.algorithm
        },
        tenantId
      };
      onSave(config);
    });
  };

  const getCurrentAlgorithm = () => {
    const algorithm = form.getFieldValue('algorithm') || 'default';
    switch (algorithm) {
      case 'dark':
        return darkAlgorithm;
      case 'compact':
        return compactAlgorithm;
      default:
        return defaultAlgorithm;
    }
  };

  // Preview component to show theme changes
  const PreviewComponent = () => (
    <div style={{ padding: 20, borderRadius: 8, backgroundColor: '#f5f5f5' }}>
      <h3>Real-time Preview</h3>
      <Space direction="vertical" size="middle" style={{ width: '100%', marginTop: 16 }}>
        <div>
          <Button type="primary" style={{ marginRight: 8 }}>Primary Button</Button>
          <Button style={{ marginRight: 8 }}>Default Button</Button>
          <Button type="dashed" style={{ marginRight: 8 }}>Dashed Button</Button>
          <Button type="text" style={{ marginRight: 8 }}>Text Button</Button>
          <Button type="link">Link Button</Button>
        </div>
        
        <div>
          <Input placeholder="Input" style={{ width: 200, marginRight: 8 }} />
          <Select placeholder="Select" style={{ width: 200 }}>
            <Select.Option value="option1">Option 1</Select.Option>
            <Select.Option value="option2">Option 2</Select.Option>
          </Select>
        </div>
        
        <div style={{ display: 'flex', gap: 16 }}>
          <div style={{ flex: 1 }}>
            <h4>Card Example</h4>
            <Card title="Card Title" bordered={false} style={{ marginTop: 8 }}>
              This is a card content with the current theme style.
            </Card>
          </div>
        </div>
      </Space>
    </div>
  );

  const currentToken = form.getFieldValue('token') || {};

  return (
    <Card title="Theme Customization" bordered={false} style={{ width: '100%' }}>
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="Theme Name"
            rules={[{ required: true, message: 'Please enter theme name' }]}
          >
            <Input placeholder="Enter theme name" />
          </Form.Item>

          <Form.Item label="Select Theme">
            <Select
              placeholder="Choose an existing theme"
              value={selectedTheme}
              onChange={handleThemeChange}
              style={{ width: 300 }}
              loading={loading}
            >
              {themes.map(theme => (
                <Select.Option key={theme.id} value={theme.id}>
                  {theme.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Divider>Color Configuration</Divider>

          <Form.Item name={['token', 'colorPrimary']} label="Primary Color">
            <ColorPicker showText />
          </Form.Item>

          <Form.Item name={['token', 'colorSuccess']} label="Success Color">
            <ColorPicker showText />
          </Form.Item>

          <Form.Item name={['token', 'colorWarning']} label="Warning Color">
            <ColorPicker showText />
          </Form.Item>

          <Form.Item name={['token', 'colorError']} label="Error Color">
            <ColorPicker showText />
          </Form.Item>

          <Divider>Typography</Divider>

          <Form.Item name={['token', 'fontSize']} label="Base Font Size">
            <Slider min={12} max={20} step={1} />
          </Form.Item>

          <Divider>Theme Algorithm</Divider>

          <Form.Item name="algorithm" label="Algorithm">
            <Select placeholder="Select theme algorithm">
              <Select.Option value="default">Default</Select.Option>
              <Select.Option value="dark">Dark</Select.Option>
              <Select.Option value="compact">Compact</Select.Option>
            </Select>
          </Form.Item>
        </Form>

        <Divider>Real-time Preview</Divider>

        <DesignTokenContext.Provider
          value={{
            token: currentToken,
            theme: { algorithm: getCurrentAlgorithm() } as any,
            override: { override: currentToken },
            hashed: true
          }}
        >
          <PreviewComponent />
        </DesignTokenContext.Provider>

        <div style={{ textAlign: 'right' }}>
          <Button type="primary" onClick={handleSave}>
            Save Theme Configuration
          </Button>
        </div>
      </Space>
    </Card>
  );
};

export default ThemeCustomizationPanel;