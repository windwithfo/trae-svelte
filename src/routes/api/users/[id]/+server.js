import { json } from '@sveltejs/kit';
import fs from 'fs';
import path from 'path';

/**
 * 获取单个用户信息API接口
 * GET /api/users/:id
 */
export async function GET({ params }) {
  try {
    const { id } = params;
    
    // 读取用户数据
    const usersPath = path.join(process.cwd(), 'mock', 'users.json');
    const usersData = JSON.parse(fs.readFileSync(usersPath, 'utf8'));
    
    // 查找用户
    const user = usersData.users.find(u => u.id === id);
    
    if (!user) {
      return json({
        success: false,
        message: '用户不存在'
      }, { status: 404 });
    }
    
    // 返回用户信息（不包含密码）
    const { password: _, ...userInfo } = user;
    
    return json({
      success: true,
      message: '获取用户信息成功',
      data: userInfo
    });
    
  } catch (error) {
    console.error('获取用户信息接口错误:', error);
    return json({
      success: false,
      message: '服务器内部错误'
    }, { status: 500 });
  }
}

/**
 * 更新用户信息API接口
 * PUT /api/users/:id
 */
export async function PUT({ params, request }) {
  try {
    const { id } = params;
    const { username, email, name, role, avatar } = await request.json();
    
    // 验证输入参数
    if (!username || !email || !name || !role) {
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
    
    // 查找用户
    const userIndex = usersData.users.findIndex(u => u.id === id);
    
    if (userIndex === -1) {
      return json({
        success: false,
        message: '用户不存在'
      }, { status: 404 });
    }
    
    const user = usersData.users[userIndex];
    
    // 检查邮箱是否已被其他用户使用
    const existingEmail = usersData.users.find(u => u.email === email && u.id !== id);
    if (existingEmail) {
      return json({
        success: false,
        message: '该邮箱已被其他用户使用'
      }, { status: 400 });
    }
    
    // 检查用户名是否已被其他用户使用
    const existingUsername = usersData.users.find(u => u.username === username && u.id !== id);
    if (existingUsername) {
      return json({
        success: false,
        message: '该用户名已被其他用户使用'
      }, { status: 400 });
    }
    
    // 更新用户信息
    user.username = username;
    user.email = email;
    user.name = name;
    user.role = role;
    if (avatar) {
      user.avatar = avatar;
    }
    
    // 保存用户数据
    fs.writeFileSync(usersPath, JSON.stringify(usersData, null, 2));
    
    // 返回更新后的用户信息（不包含密码）
    const { password: _, ...userInfo } = user;
    
    return json({
      success: true,
      message: '更新用户信息成功',
      data: userInfo
    });
    
  } catch (error) {
    console.error('更新用户信息接口错误:', error);
    return json({
      success: false,
      message: '服务器内部错误'
    }, { status: 500 });
  }
}

/**
 * 删除用户API接口
 * DELETE /api/users/:id
 */
export async function DELETE({ params }) {
  try {
    const { id } = params;
    
    // 读取用户数据
    const usersPath = path.join(process.cwd(), 'mock', 'users.json');
    const usersData = JSON.parse(fs.readFileSync(usersPath, 'utf8'));
    
    // 查找用户
    const userIndex = usersData.users.findIndex(u => u.id === id);
    
    if (userIndex === -1) {
      return json({
        success: false,
        message: '用户不存在'
      }, { status: 404 });
    }
    
    // 删除用户
    usersData.users.splice(userIndex, 1);
    
    // 保存用户数据
    fs.writeFileSync(usersPath, JSON.stringify(usersData, null, 2));
    
    return json({
      success: true,
      message: '删除用户成功'
    });
    
  } catch (error) {
    console.error('删除用户接口错误:', error);
    return json({
      success: false,
      message: '服务器内部错误'
    }, { status: 500 });
  }
}