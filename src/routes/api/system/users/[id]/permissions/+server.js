import { json } from '@sveltejs/kit';
import fs from 'fs';
import path from 'path';

/**
 * 为用户赋予页面访问权限API接口
 * PUT /api/system/users/:id/permissions
 */
export async function PUT({ request, params }) {
	try {
		const userId = parseInt(params.id);
		const { permissions } = await request.json();

		// 验证输入参数
		if (isNaN(userId) || !Array.isArray(permissions)) {
			return json({
				success: false,
				message: '参数错误'
			}, { status: 400 });
		}

		// 读取用户数据
		const usersPath = path.join(process.cwd(), 'mock', 'users.json');
		const usersData = JSON.parse(fs.readFileSync(usersPath, 'utf8'));

		// 查找用户
		const userIndex = usersData.users.findIndex(user => user.id === userId);
		if (userIndex === -1) {
			return json({
				success: false,
				message: '用户不存在'
			}, { status: 404 });
		}

		// 更新用户权限
		usersData.users[userIndex].permissions = permissions;

		// 保存更新后的用户数据
		fs.writeFileSync(usersPath, JSON.stringify(usersData, null, 2));

		// 返回更新后的用户信息（不包含密码）
		const { password, ...userInfo } = usersData.users[userIndex];

		return json({
			success: true,
			message: '权限更新成功',
			data: {
				user: userInfo
			}
		});

	} catch (error) {
		console.error('更新用户权限接口错误:', error);
		return json({
			success: false,
			message: '服务器内部错误'
		}, { status: 500 });
	}
}
