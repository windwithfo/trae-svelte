import { json } from '@sveltejs/kit';
import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

/**
 * 获取角色列表API接口
 * GET /api/roles
 */
export async function GET({ request }) {
  try {
    // 读取角色数据
    const rolesPath = path.join(process.cwd(), 'mock', 'roles.json');
    
    // 检查文件是否存在
    if (!fs.existsSync(rolesPath)) {
      // 如果文件不存在，创建默认角色
      const defaultRoles = [
        {
          id: uuidv4(),
          name: '管理员',
          code: 'admin',
          permissions: ['manage_users', 'manage_roles', 'view_reports', 'manage_settings', 'view_dashboard'],
          createdAt: new Date().toISOString()
        },
        {
          id: uuidv4(),
          name: '普通用户',
          code: 'user',
          permissions: ['view_dashboard'],
          createdAt: new Date().toISOString()
        }
      ];
      
      fs.writeFileSync(rolesPath, JSON.stringify({ roles: defaultRoles }, null, 2));
      
      return json({
        success: true,
        message: '获取角色列表成功',
        data: defaultRoles
      });
    }
    
    // 读取角色数据
    const rolesData = JSON.parse(fs.readFileSync(rolesPath, 'utf8'));
    
    return json({
      success: true,
      message: '获取角色列表成功',
      data: rolesData.roles
    });
    
  } catch (error) {
    console.error('获取角色列表接口错误:', error);
    return json({
      success: false,
      message: '服务器内部错误'
    }, { status: 500 });
  }
}

/**
 * 创建角色API接口
 * POST /api/roles
 */
export async function POST({ request }) {
  try {
    const { name, code, permissions } = await request.json();
    
    // 验证输入参数
    if (!name || !code || !Array.isArray(permissions)) {
      return json({
        success: false,
        message: '所有字段都不能为空，权限必须是数组'
      }, { status: 400 });
    }
    
    // 验证角色代码是否唯一
    const rolesPath = path.join(process.cwd(), 'mock', 'roles.json');
    const rolesData = fs.existsSync(rolesPath) ? JSON.parse(fs.readFileSync(rolesPath, 'utf8')) : { roles: [] };
    
    const existingRole = rolesData.roles.find(r => r.code === code);
    if (existingRole) {
      return json({
        success: false,
        message: '角色代码已存在'
      }, { status: 400 });
    }
    
    // 创建新角色
    const newRole = {
      id: uuidv4(),
      name,
      code,
      permissions,
      createdAt: new Date().toISOString()
    };
    
    // 添加到角色列表
    rolesData.roles.push(newRole);
    
    // 保存角色数据
    fs.writeFileSync(rolesPath, JSON.stringify(rolesData, null, 2));
    
    return json({
      success: true,
      message: '创建角色成功',
      data: newRole
    });
    
  } catch (error) {
    console.error('创建角色接口错误:', error);
    return json({
      success: false,
      message: '服务器内部错误'
    }, { status: 500 });
  }
}