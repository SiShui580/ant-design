import React from 'react';
import { Tabs, message } from '../index';
import PermissionConfigPanel from './PermissionConfigPanel';
import ThemeCustomizationPanel from './ThemeCustomizationPanel';
import { Form } from '../index';
const { useForm } = Form;

const { TabPane } = Tabs;

interface PermissionThemeConfigProps {
  tenantId?: string;
}

const PermissionThemeConfig: React.FC<PermissionThemeConfigProps> = ({ tenantId = 'default' }) => {
  const [permissionForm] = useForm();
  const [themeForm] = useForm();

  const handlePermissionSave = async (config: any) => {
    try {
      const method = config.id.includes('template-') ? 'PUT' : 'POST';
      const response = await fetch(`http://localhost:3001/api/permission-templates${method === 'PUT' ? `/${config.id}` : ''}`, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(config),
      });
      
      if (response.ok) {
        const data = await response.json();
        message.success('Permission configuration saved successfully');
        return data;
      } else {
        throw new Error('Failed to save permission configuration');
      }
    } catch (error) {
      message.error('Failed to save permission configuration');
      console.error('Error saving permission config:', error);
    }
  };

  const handleThemeSave = async (config: any) => {
    try {
      const method = config.id.includes('theme-') ? 'PUT' : 'POST';
      const response = await fetch(`http://localhost:3001/api/theme-configs${method === 'PUT' ? `/${config.id}` : ''}`, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(config),
      });
      
      if (response.ok) {
        const data = await response.json();
        message.success('Theme configuration saved successfully');
        return data;
      } else {
        throw new Error('Failed to save theme configuration');
      }
    } catch (error) {
      message.error('Failed to save theme configuration');
      console.error('Error saving theme config:', error);
    }
  };

  return (
    <div style={{ width: '100%' }}>
      <Tabs defaultActiveKey="1">
        <TabPane tab="Component Permission" key="1">
          <PermissionConfigPanel
            form={permissionForm}
            onSave={handlePermissionSave}
            tenantId={tenantId}
          />
        </TabPane>
        <TabPane tab="Theme Customization" key="2">
          <ThemeCustomizationPanel
            form={themeForm}
            onSave={handleThemeSave}
            tenantId={tenantId}
          />
        </TabPane>
      </Tabs>
    </div>
  );
};

export default PermissionThemeConfig;
export { PermissionConfigPanel, ThemeCustomizationPanel };