import { json } from '@sveltejs/kit';
import fs from 'fs';
import path from 'path';

/**
 * 获取单个角色信息API接口
 * GET /api/roles/:id
 */
export async function GET({ params }) {
  try {
    const { id } = params;
    
    // 读取角色数据
    const rolesPath = path.join(process.cwd(), 'mock', 'roles.json');
    
    // 检查文件是否存在
    if (!fs.existsSync(rolesPath)) {
      return json({
        success: false,
        message: '角色数据文件不存在'
      }, { status: 404 });
    }
    
    // 读取角色数据
    const rolesData = JSON.parse(fs.readFileSync(rolesPath, 'utf8'));
    
    // 查找角色
    const role = rolesData.roles.find(r => r.id === id);
    
    if (!role) {
      return json({
        success: false,
        message: '角色不存在'
      }, { status: 404 });
    }
    
    return json({
      success: true,
      message: '获取角色信息成功',
      data: role
    });
    
  } catch (error) {
    console.error('获取角色信息接口错误:', error);
    return json({
      success: false,
      message: '服务器内部错误'
    }, { status: 500 });
  }
}

/**
 * 更新角色信息API接口
 * PUT /api/roles/:id
 */
export async function PUT({ params, request }) {
  try {
    const { id } = params;
    const { name, code, permissions } = await request.json();
    
    // 验证输入参数
    if (!name || !code || !Array.isArray(permissions)) {
      return json({
        success: false,
        message: '所有字段都不能为空，权限必须是数组'
      }, { status: 400 });
    }
    
    // 读取角色数据
    const rolesPath = path.join(process.cwd(), 'mock', 'roles.json');
    
    // 检查文件是否存在
    if (!fs.existsSync(rolesPath)) {
      return json({
        success: false,
        message: '角色数据文件不存在'
      }, { status: 404 });
    }
    
    // 读取角色数据
    const rolesData = JSON.parse(fs.readFileSync(rolesPath, 'utf8'));
    
    // 查找角色
    const roleIndex = rolesData.roles.findIndex(r => r.id === id);
    
    if (roleIndex === -1) {
      return json({
        success: false,
        message: '角色不存在'
      }, { status: 404 });
    }
    
    const role = rolesData.roles[roleIndex];
    
    // 检查角色代码是否已被其他角色使用
    const existingRole = rolesData.roles.find(r => r.code === code && r.id !== id);
    if (existingRole) {
      return json({
        success: false,
        message: '角色代码已存在'
      }, { status: 400 });
    }
    
    // 更新角色信息
    role.name = name;
    role.code = code;
    role.permissions = permissions;
    
    // 保存角色数据
    fs.writeFileSync(rolesPath, JSON.stringify(rolesData, null, 2));
    
    return json({
      success: true,
      message: '更新角色信息成功',
      data: role
    });
    
  } catch (error) {
    console.error('更新角色信息接口错误:', error);
    return json({
      success: false,
      message: '服务器内部错误'
    }, { status: 500 });
  }
}

/**
 * 删除角色API接口
 * DELETE /api/roles/:id
 */
export async function DELETE({ params }) {
  try {
    const { id } = params;
    
    // 读取角色数据
    const rolesPath = path.join(process.cwd(), 'mock', 'roles.json');
    
    // 检查文件是否存在
    if (!fs.existsSync(rolesPath)) {
      return json({
        success: false,
        message: '角色数据文件不存在'
      }, { status: 404 });
    }
    
    // 读取角色数据
    const rolesData = JSON.parse(fs.readFileSync(rolesPath, 'utf8'));
    
    // 查找角色
    const roleIndex = rolesData.roles.findIndex(r => r.id === id);
    
    if (roleIndex === -1) {
      return json({
        success: false,
        message: '角色不存在'
      }, { status: 404 });
    }
    
    // 获取角色信息
    const role = rolesData.roles[roleIndex];
    
    // 不允许删除系统默认角色
    if (role.code === 'admin' || role.code === 'user') {
      return json({
        success: false,
        message: '不允许删除系统默认角色'
      }, { status: 403 });
    }
    
    // 删除角色
    rolesData.roles.splice(roleIndex, 1);
    
    // 保存角色数据
    fs.writeFileSync(rolesPath, JSON.stringify(rolesData, null, 2));
    
    return json({
      success: true,
      message: '删除角色成功'
    });
    
  } catch (error) {
    console.error('删除角色接口错误:', error);
    return json({
      success: false,
      message: '服务器内部错误'
    }, { status: 500 });
  }
}