import { json, redirect } from '@sveltejs/kit';
import fs from 'fs';
import path from 'path';
import { serialize } from 'cookie';

/**
 * 用户登录API接口
 * POST /api/auth/login
 */
export async function POST({ request }) {
  try {
    const { email, password } = await request.json();
    
    // 验证输入参数
    if (!email || !password) {
      return json({
        success: false,
        message: '邮箱和密码不能为空'
      }, { status: 400 });
    }
    
    // 读取用户数据
    const usersPath = path.join(process.cwd(), 'mock', 'users.json');
    const usersData = JSON.parse(fs.readFileSync(usersPath, 'utf8'));
    
    // 查找用户
    const user = usersData.users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      return json({
        success: false,
        message: '邮箱或密码错误'
      }, { status: 401 });
    }
    
    // 更新最后登录时间
    user.lastLogin = new Date().toISOString();
    fs.writeFileSync(usersPath, JSON.stringify(usersData, null, 2));
    
    // 返回用户信息（不包含密码）
    const { password: _, ...userInfo } = user;
    const token = generateToken(user.id);

    // 设置cookie
    const headers = new Headers();
    headers.append('Set-Cookie', serialize('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24, // 24小时
      path: '/'
    }));

    return json({
      success: true,
      message: '登录成功',
      data: {
        user: userInfo,
        token
      }
    }, { headers });
    
  } catch (error) {
    console.error('登录接口错误:', error);
    return json({
      success: false,
      message: '服务器内部错误'
    }, { status: 500 });
  }
}

/**
 * 生成简单的JWT token（模拟）
 */
function generateToken(userId) {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64');
  const payload = Buffer.from(JSON.stringify({
    userId,
    exp: Math.floor(Date.now() / 1000) + (60 * 60 * 24) // 24小时过期
  })).toString('base64');
  const signature = 'mock_signature';
  
  return `${header}.${payload}.${signature}`;
}