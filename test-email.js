const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'smtp.qq.com',
  port: 465,
  secure: true,
  auth: {
    user: '2013491816@qq.com',
    pass: 'csduavlhruahccfa'
  }
});

async function testEmail() {
  try {
    console.log('正在测试邮件发送...');
    console.log('SMTP配置:');
    console.log('  Host: smtp.qq.com');
    console.log('  Port: 465');
    console.log('  Secure: true');
    console.log('  User: 2013491816@qq.com');
    
    const mailOptions = {
      from: '2013491816@qq.com',
      to: '2013491816@qq.com',
      subject: '测试邮件',
      text: '这是一封测试邮件，用于验证邮件发送功能是否正常工作。'
    };
    
    const info = await transporter.sendMail(mailOptions);
    console.log('邮件发送成功！');
    console.log('Message ID:', info.messageId);
    console.log('Response:', info.response);
  } catch (error) {
    console.error('邮件发送失败！');
    console.error('错误信息:', error.message);
    console.error('错误代码:', error.code);
    console.error('完整错误:', error);
  }
}

testEmail();
