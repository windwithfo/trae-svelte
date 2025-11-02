import { json } from '@sveltejs/kit';
import fs from 'fs';
import path from 'path';

/**
 * 获取所有普通用户列表API接口
 * GET /api/system/users
 */
export async function GET() {
	try {
		// 读取用户数据
		const usersPath = path.join(process.cwd(), 'mock', 'users.json');
		const usersData = JSON.parse(fs.readFileSync(usersPath, 'utf8'));

		// 过滤出普通用户（排除管理员）
		const normalUsers = usersData.users.filter(user => user.role === 'user');

		// 返回用户列表（不包含密码）
		const usersWithoutPassword = normalUsers.map(user => {
			const { password, ...userInfo } = user;
			return userInfo;
		});

		return json({
			success: true,
			message: '获取用户列表成功',
			data: {
				users: usersWithoutPassword
			}
		});

	} catch (error) {
		console.error('获取用户列表接口错误:', error);
		return json({
			success: false,
			message: '服务器内部错误'
		}, { status: 500 });
	}
}
