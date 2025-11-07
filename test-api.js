const axios = require('axios');

// 测试组件使用数据分析接口
axios.get('http://localhost:3001/api/component-usage')
  .then(response => {
    console.log('组件使用数据分析接口测试成功：');
    console.log(JSON.stringify(response.data, null, 2));
  })
  .catch(error => {
    console.error('组件使用数据分析接口测试失败：', error.message);
  });

// 测试版本兼容性校验服务
axios.get('http://localhost:3001/api/version-compatibility?version=5.28.0')
  .then(response => {
    console.log('\n版本兼容性校验服务测试成功：');
    console.log(JSON.stringify(response.data, null, 2));
  })
  .catch(error => {
    console.error('\n版本兼容性校验服务测试失败：', error.message);
    console.error('错误详情：', error.response ? error.response.data : error);
  });

// 测试AI组件推荐接口
axios.get('http://localhost:3001/api/ai-component-recommend?keyword=Button')
  .then(response => {
    console.log('\nAI组件推荐接口测试成功：');
    console.log(JSON.stringify(response.data, null, 2));
  })
  .catch(error => {
    console.error('\nAI组件推荐接口测试失败：', error.message);
    console.error('错误详情：', error.response ? error.response.data : error);
  });