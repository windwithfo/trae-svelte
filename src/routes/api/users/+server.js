import { json } from '@sveltejs/kit';
import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

/**
 * 获取用户列表API接口
 * GET /api/users
 */
export async function GET({ params, url }) {
  try {
    // 读取用户数据
    const usersPath = path.join(process.cwd(), 'mock', 'users.json');
    console.log('用户数据文件路径:', usersPath);
    
    // 检查文件是否存在
    if (!fs.existsSync(usersPath)) {
      console.error('用户数据文件不存在:', usersPath);
      return json({
        success: false,
        message: '用户数据文件不存在'
      }, { status: 500 });
    }
    
    // 读取文件内容
    const usersData = JSON.parse(fs.readFileSync(usersPath, 'utf8'));
    console.log('用户数据:', usersData);
    
    // 返回用户列表（不包含密码）
    const users = usersData.users.map(user => {
      const { password: _, ...userInfo } = user;
      return userInfo;
    });
    
    return json({
      success: true,
      message: '获取用户列表成功',
      data: users
    });
    
  } catch (error) {
    console.error('获取用户列表接口错误:', error);
    return json({
      success: false,
      message: '服务器内部错误',
      error: error.message
    }, { status: 500 });
  }
}

/**
 * 创建用户API接口
 * POST /api/users
 */
export async function POST({ request }) {
  try {
    const { username, email, password, name, role } = await request.json();
    
    // 验证输入参数
    if (!username || !email || !password || !name || !role) {
      return json({
        success: false,
        message: '所有字段都不能为空'
      }, { status: 400 });
    }
    
    // 验证角色是否合法
    if (role !== 'admin' && role !== 'user') {
      return json({
        success: false,
        message: '角色必须是admin或user'
      }, { status: 400 });
    }
    
    // 读取用户数据
    const usersPath = path.join(process.cwd(), 'mock', 'users.json');
    const usersData = JSON.parse(fs.readFileSync(usersPath, 'utf8'));
    
    // 检查邮箱是否已存在
    const existingUser = usersData.users.find(u => u.email === email);
    if (existingUser) {
      return json({
        success: false,
        message: '该邮箱已被注册'
      }, { status: 400 });
    }
    
    // 检查用户名是否已存在
    const existingUsername = usersData.users.find(u => u.username === username);
    if (existingUsername) {
      return json({
        success: false,
        message: '该用户名已被使用'
      }, { status: 400 });
    }
    
    // 生成随机头像
    const avatars = ['/avatars/admin.jpg', '/avatars/user1.jpg', '/avatars/user2.jpg'];
    const randomAvatar = avatars[Math.floor(Math.random() * avatars.length)];
    
    // 创建新用户
    const newUser = {
      id: uuidv4(),
      username,
      email,
      password,
      name,
      avatar: randomAvatar,
      role,
      createdAt: new Date().toISOString(),
      lastLogin: null
    };
    
    // 添加到用户列表
    usersData.users.push(newUser);
    
    // 保存用户数据
    fs.writeFileSync(usersPath, JSON.stringify(usersData, null, 2));
    
    // 返回新创建的用户信息（不包含密码）
    const { password: _, ...userInfo } = newUser;
    
    return json({
      success: true,
      message: '创建用户成功',
      data: userInfo
    });
    
  } catch (error) {
    console.error('创建用户接口错误:', error);
    return json({
      success: false,
      message: '服务器内部错误'
    }, { status: 500 });
  }
}