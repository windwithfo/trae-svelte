import { json } from '@sveltejs/kit';

/**
 * 获取除登录页外的所有可访问页面API接口
 * GET /api/system/pages
 */
export async function GET() {
	try {
		// 定义所有可访问页面（除登录页外）
		// 这里可以根据实际路由结构动态生成，目前先手动定义
		const pages = [
			{ name: '首页', path: '/' },
			{ name: '个人资料', path: '/profile' },
			{ name: '系统管理', path: '/system' }
		];

		return json({
			success: true,
			message: '获取页面列表成功',
			data: {
				pages
			}
		});

	} catch (error) {
		console.error('获取页面列表接口错误:', error);
		return json({
			success: false,
			message: '服务器内部错误'
		}, { status: 500 });
	}
}
