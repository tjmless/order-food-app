const express = require('express');
const cors = require('cors');
const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

const DATA_FILE = path.join(__dirname, 'combinations.json');
const CONFIG_FILE = path.join(__dirname, 'email-config.json');

let emailConfig;
try {
  const configData = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
  emailConfig = configData.email || configData;
} catch (error) {
  console.log('Warning: email-config.json not found, using default config');
  emailConfig = {
    service: 'qq',
    user: '2013491816@qq.com',
    pass: 'your_qq_email_authorization_code'
  };
}

const transporter = nodemailer.createTransport({
  host: 'smtp.qq.com',
  port: 465,
  secure: true,
  auth: {
    user: emailConfig.user,
    pass: emailConfig.pass
  }
});

function loadCombinations() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, 'utf8');
      return JSON.parse(data);
    }
    return [];
  } catch (error) {
    console.error('Error loading combinations:', error);
    return [];
  }
}

function saveCombinations(combinations) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(combinations, null, 2));
  } catch (error) {
    console.error('Error saving combinations:', error);
  }
}

const wss = new WebSocket.Server({ port: 8080 });

wss.on('connection', (ws) => {
  console.log('New client connected');
  
  ws.on('close', () => {
    console.log('Client disconnected');
  });
});

function broadcastCombinations() {
  const combinations = loadCombinations();
  const message = JSON.stringify({
    type: 'combinations_update',
    data: combinations
  });
  
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  });
}

app.get('/api/combinations', (req, res) => {
  try {
    const combinations = loadCombinations();
    res.json(combinations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/combinations', (req, res) => {
  try {
    const { name, items, method } = req.body;
    
    if (!name || !items || !method) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    const combinations = loadCombinations();
    const newCombination = {
      id: Date.now(),
      name,
      items,
      method,
      created_at: new Date().toISOString()
    };
    
    combinations.push(newCombination);
    saveCombinations(combinations);
    
    broadcastCombinations();
    
    res.json(newCombination);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/combinations/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { name, items, method } = req.body;
    
    let combinations = loadCombinations();
    const index = combinations.findIndex(c => c.id === parseInt(id));
    
    if (index === -1) {
      return res.status(404).json({ error: 'Combination not found' });
    }
    
    if (name) combinations[index].name = name;
    if (items) combinations[index].items = items;
    if (method) combinations[index].method = method;
    
    saveCombinations(combinations);
    broadcastCombinations();
    
    res.json(combinations[index]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/combinations/:id', (req, res) => {
  try {
    const { id } = req.params;
    let combinations = loadCombinations();
    combinations = combinations.filter(c => c.id !== parseInt(id));
    saveCombinations(combinations);
    
    broadcastCombinations();
    
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/send-order-email', async (req, res) => {
  try {
    console.log('收到邮件发送请求');
    const { orderDetails } = req.body;
    
    console.log('订单详情:', orderDetails);
    
    if (!orderDetails) {
      console.log('错误：缺少订单详情');
      return res.status(400).json({ error: 'Missing order details' });
    }
    
    console.log('准备发送邮件...');
    console.log('发件人:', emailConfig.user);
    console.log('收件人: 2013491816@qq.com');
    
    const mailOptions = {
      from: emailConfig.user,
      to: '2013491816@qq.com',
      subject: '新订单通知',
      text: `恭喜下单成功咯，请复制以下信息发送给最爱你的人：\n\n${orderDetails}`
    };
    
    console.log('邮件内容:', mailOptions.text);
    
    const info = await transporter.sendMail(mailOptions);
    console.log('邮件发送成功！');
    console.log('Message ID:', info.messageId);
    console.log('Response:', info.response);
    
    res.json({ success: true, message: '邮件发送成功' });
  } catch (error) {
    console.error('邮件发送失败！');
    console.error('错误信息:', error.message);
    console.error('错误代码:', error.code);
    console.error('完整错误:', error);
    res.status(500).json({ error: '邮件发送失败', details: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`WebSocket server running on ws://localhost:8080`);
});
