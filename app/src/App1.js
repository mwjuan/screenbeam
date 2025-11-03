import React, { useState } from 'react';
import './App.css';
import { Button, Upload, message, Input } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import axios from 'axios';
import { Info } from 'web-controls';

const { TextArea } = Input;

function App() {
  const [result, setResult] = useState();

  let url = `${window.location.origin}/api`
  let client = axios.create();

  client.interceptors.request.use((cfg) => {
    cfg.baseURL = url;
    return cfg;
  });

  const props = {
    name: 'file',
    action: `${url}/file`,
    onChange(info) {
      if (info.file.status !== 'uploading') {
        console.log(info.file, info.fileList);
      }
      if (info.file.status === 'done') {
        message.success(`${info.file.name} file uploaded successfully`);
      } else if (info.file.status === 'error') {
        message.error(`${info.file.name} file upload failed.`);
      }
    }
  }

  const login = async () => {
    let result = await client.post('/login');
    setResult(JSON.stringify(result.data))
  }

  return (
    <div className="App" style={{ display: 'flex', flexDirection: 'column', margin: 20, width: '50%' }}>
      <div style={{ display: 'flex' }}>
        <Button style={{ margin: 10 }} type='primary' onClick={login}>登录</Button>
        <Upload {...props} >
          <Button icon={<UploadOutlined />} style={{ margin: 10 }}>上传图片</Button>
        </Upload>
      </div>
      <TextArea rows={20} style={{ marginLeft: 10 }} value={result} />
    </div>
  );
}

export default App;
