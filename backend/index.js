const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Mock data for permission templates
const permissionTemplates = [
  {
    id: 'template-1',
    name: 'Admin Template',
    description: 'Full access to all components',
    permissions: {
      Form: { enabled: true, fields: ['all'] },
      Table: { enabled: true, operations: ['all'] },
      Button: { enabled: true, types: ['all'] },
      Modal: { enabled: true },
      Menu: { enabled: true }
    },
    tenantId: 'default'
  },
  {
    id: 'template-2',
    name: 'User Template',
    description: 'Limited access to components',
    permissions: {
      Form: { enabled: true, fields: ['name', 'email'] },
      Table: { enabled: true, operations: ['view'] },
      Button: { enabled: true, types: ['primary', 'default'] },
      Modal: { enabled: false },
      Menu: { enabled: true, items: ['dashboard', 'profile'] }
    },
    tenantId: 'default'
  }
];

// Mock data for theme configurations
const themeConfigurations = [
  {
    id: 'theme-1',
    name: 'Default Theme',
    config: {
      token: {
        colorPrimary: '#1890ff',
        colorSuccess: '#52c41a',
        colorWarning: '#faad14',
        colorError: '#f5222d',
        fontSize: 14
      },
      algorithm: 'default'
    },
    tenantId: 'default'
  },
  {
    id: 'theme-2',
    name: 'Dark Theme',
    config: {
      token: {
        colorPrimary: '#1890ff',
        colorBgContainer: '#141414',
        colorText: '#ffffff'
      },
      algorithm: 'dark'
    },
    tenantId: 'default'
  }
];

// Routes for Permission Templates
app.get('/api/permission-templates', (req, res) => {
  const { tenantId } = req.query;
  const templates = tenantId 
    ? permissionTemplates.filter(t => t.tenantId === tenantId)
    : permissionTemplates;
  res.json(templates);
});

app.get('/api/permission-templates/:id', (req, res) => {
  const { id } = req.params;
  const template = permissionTemplates.find(t => t.id === id);
  if (template) {
    res.json(template);
  } else {
    res.status(404).json({ error: 'Template not found' });
  }
});

app.post('/api/permission-templates', (req, res) => {
  const newTemplate = {
    id: `template-${Date.now()}`,
    ...req.body,
    createdAt: new Date().toISOString()
  };
  permissionTemplates.push(newTemplate);
  res.json(newTemplate);
});

app.put('/api/permission-templates/:id', (req, res) => {
  const { id } = req.params;
  const index = permissionTemplates.findIndex(t => t.id === id);
  if (index !== -1) {
    permissionTemplates[index] = { ...permissionTemplates[index], ...req.body };
    res.json(permissionTemplates[index]);
  } else {
    res.status(404).json({ error: 'Template not found' });
  }
});

// Routes for Theme Configurations
app.get('/api/theme-configs', (req, res) => {
  const { tenantId } = req.query;
  const themes = tenantId 
    ? themeConfigurations.filter(t => t.tenantId === tenantId)
    : themeConfigurations;
  res.json(themes);
});

app.get('/api/theme-configs/:id', (req, res) => {
  const { id } = req.params;
  const theme = themeConfigurations.find(t => t.id === id);
  if (theme) {
    res.json(theme);
  } else {
    res.status(404).json({ error: 'Theme not found' });
  }
});

app.post('/api/theme-configs', (req, res) => {
  const newTheme = {
    id: `theme-${Date.now()}`,
    ...req.body,
    createdAt: new Date().toISOString()
  };
  themeConfigurations.push(newTheme);
  res.json(newTheme);
});

app.put('/api/theme-configs/:id', (req, res) => {
  const { id } = req.params;
  const index = themeConfigurations.findIndex(t => t.id === id);
  if (index !== -1) {
    themeConfigurations[index] = { ...themeConfigurations[index], ...req.body };
    res.json(themeConfigurations[index]);
  } else {
    res.status(404).json({ error: 'Theme not found' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});