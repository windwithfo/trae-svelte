import { redirect } from '@sveltejs/kit';
import { users } from '$lib/data/users';

/**
 * 路由保护中间件
 * 检查用户是否有权限访问当前页面
 */
export async function handle({ event, resolve }) {
	const { url, cookies } = event;
	const path = url.pathname;

	// 不需要验证的页面列表
	const publicPages = ['/login', '/api/auth/login'];

	// 检查是否是公开页面
	const isPublicPage = publicPages.some(page => path.startsWith(page));

	// 如果是公开页面，直接放行
	if (isPublicPage) {
		return resolve(event);
	}

	// 检查用户是否已登录
	const token = cookies.get('token');
	if (!token) {
		throw redirect(302, '/login');
	}

	// 这里应该验证token的有效性并获取用户信息
	// 目前先模拟获取用户信息
	const user = await mockGetUserFromToken(token);

	// 如果用户不存在，重定向到登录页
	if (!user) {
		cookies.delete('token');
		throw redirect(302, '/login');
	}

	// 检查用户是否有权限访问当前页面
	const hasPermission = await checkPermission(user, path);

	// 如果没有权限，重定向到无授权提示页面
	if (!hasPermission) {
		throw redirect(302, '/unauthorized');
	}

	// 将用户信息添加到event.locals中，以便在页面中使用
	event.locals.user = user;

	return resolve(event);
}

/**
 * 模拟从token中获取用户信息
 */
async function mockGetUserFromToken(token) {
	// 简单模拟：从token中解析出userId（实际应该是验证token签名）
	try {
		const payload = token.split('.')[1];
		const decoded = JSON.parse(Buffer.from(payload, 'base64').toString());
		return users.find(user => user.id === decoded.userId);
	} catch (error) {
		return null;
	}
}

/**
 * 检查用户是否有权限访问指定页面
 */
async function checkPermission(user, path) {
	// 管理员拥有所有权限
	if (user.role === 'admin') {
		return true;
	}

	// 检查用户是否有该页面的权限
	return user.permissions?.includes(path) || false;
}
