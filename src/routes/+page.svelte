<script>
	// 模拟数据
	const stats = [
		{ label: '总用户数', value: '1,234', icon: '👥', change: '+12%', color: 'blue' },
		{ label: '今日访问', value: '567', icon: '📊', change: '+8%', color: 'green' },
		{ label: '订单数量', value: '89', icon: '📦', change: '-3%', color: 'orange' },
		{ label: '收入总额', value: '¥45,678', icon: '💰', change: '+15%', color: 'purple' }
	];
	
	const recentActivities = [
		{ user: '张三', action: '创建了新订单', time: '2分钟前', type: 'order' },
		{ user: '李四', action: '更新了个人资料', time: '5分钟前', type: 'profile' },
		{ user: '王五', action: '提交了反馈', time: '10分钟前', type: 'feedback' },
		{ user: '赵六', action: '完成了支付', time: '15分钟前', type: 'payment' }
	];
	
	const quickActions = [
		{ label: '用户管理', icon: '👥', href: '/users', description: '管理系统用户' },
		{ label: '订单处理', icon: '📦', href: '/orders', description: '查看和处理订单' },
		{ label: '数据分析', icon: '📊', href: '/analytics', description: '查看业务数据' },
		{ label: '系统设置', icon: '⚙️', href: '/settings', description: '配置系统参数' }
	];
</script>

<div class="dashboard">
	<div class="dashboard-header">
		<h1 class="dashboard-title">仪表板</h1>
		<p class="dashboard-subtitle">欢迎回来，管理员！这是您的工作台概览。</p>
	</div>
	
	<!-- 统计卡片 -->
	<div class="stats-grid">
		{#each stats as stat}
			<div class="stat-card stat-{stat.color}">
				<div class="stat-icon">{stat.icon}</div>
				<div class="stat-content">
					<div class="stat-value">{stat.value}</div>
					<div class="stat-label">{stat.label}</div>
					<div class="stat-change">{stat.change}</div>
				</div>
			</div>
		{/each}
	</div>
	
	<div class="dashboard-content">
		<!-- 最近活动 -->
		<div class="activity-card">
			<h3 class="card-title">最近活动</h3>
			<div class="activity-list">
				{#each recentActivities as activity}
					<div class="activity-item">
						<div class="activity-icon">👤</div>
						<div class="activity-details">
							<div class="activity-text">
								<span class="user-name">{activity.user}</span>
								<span class="activity-action">{activity.action}</span>
							</div>
							<div class="activity-time">{activity.time}</div>
						</div>
					</div>
				{/each}
			</div>
		</div>
		
		<!-- 快速操作 -->
		<div class="quick-actions-card">
			<h3 class="card-title">快速操作</h3>
			<div class="actions-grid">
				{#each quickActions as action}
					<a href={action.href} class="action-item">
						<div class="action-icon">{action.icon}</div>
						<div class="action-content">
							<div class="action-label">{action.label}</div>
							<div class="action-description">{action.description}</div>
						</div>
					</a>
				{/each}
			</div>
		</div>
	</div>
</div>

<style>
	.dashboard {
		max-width: 1200px;
		margin: 0 auto;
	}
	
	.dashboard-header {
		margin-bottom: 2rem;
	}
	
	.dashboard-title {
		font-size: 2rem;
		font-weight: 700;
		color: #1e293b;
		margin: 0 0 0.5rem 0;
	}
	
	.dashboard-subtitle {
		color: #64748b;
		margin: 0;
		font-size: 1.125rem;
	}
	
	.stats-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
		gap: 1.5rem;
		margin-bottom: 2rem;
	}
	
	.stat-card {
		background: white;
		border-radius: 0.75rem;
		padding: 1.5rem;
		display: flex;
		align-items: center;
		gap: 1rem;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
		transition: transform 0.2s, box-shadow 0.2s;
	}
	
	.stat-card:hover {
		transform: translateY(-2px);
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
	}
	
	.stat-icon {
		font-size: 2.5rem;
		padding: 1rem;
		border-radius: 0.5rem;
	}
	
	.stat-blue .stat-icon { background: #dbeafe; color: #1d4ed8; }
	.stat-green .stat-icon { background: #dcfce7; color: #166534; }
	.stat-orange .stat-icon { background: #ffedd5; color: #c2410c; }
	.stat-purple .stat-icon { background: #f3e8ff; color: #7c3aed; }
	
	.stat-content {
		flex: 1;
	}
	
	.stat-value {
		font-size: 1.875rem;
		font-weight: 700;
		color: #1e293b;
		margin-bottom: 0.25rem;
	}
	
	.stat-label {
		color: #64748b;
		font-size: 0.875rem;
		margin-bottom: 0.25rem;
	}
	
	.stat-change {
		font-size: 0.75rem;
		font-weight: 600;
	}
	
	.stat-blue .stat-change { color: #1d4ed8; }
	.stat-green .stat-change { color: #166534; }
	.stat-orange .stat-change { color: #c2410c; }
	.stat-purple .stat-change { color: #7c3aed; }
	
	.dashboard-content {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1.5rem;
	}
	
	.activity-card,
	.quick-actions-card {
		background: white;
		border-radius: 0.75rem;
		padding: 1.5rem;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
	}
	
	.card-title {
		font-size: 1.25rem;
		font-weight: 600;
		color: #1e293b;
		margin: 0 0 1rem 0;
	}
	
	.activity-list {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}
	
	.activity-item {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0.75rem;
		border-radius: 0.5rem;
		transition: background-color 0.2s;
	}
	
	.activity-item:hover {
		background: #f8fafc;
	}
	
	.activity-icon {
		font-size: 1.25rem;
		padding: 0.5rem;
		background: #f1f5f9;
		border-radius: 50%;
	}
	
	.activity-details {
		flex: 1;
	}
	
	.activity-text {
		display: flex;
		gap: 0.5rem;
		margin-bottom: 0.25rem;
	}
	
	.user-name {
		font-weight: 600;
		color: #1e293b;
	}
	
	.activity-action {
		color: #64748b;
	}
	
	.activity-time {
		font-size: 0.75rem;
		color: #94a3b8;
	}
	
	.actions-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
		gap: 1rem;
	}
	
	.action-item {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 1rem;
		background: #f8fafc;
		border: 1px solid #e2e8f0;
		border-radius: 0.5rem;
		text-decoration: none;
		color: inherit;
		transition: all 0.2s;
	}
	
	.action-item:hover {
		background: #f1f5f9;
		border-color: #cbd5e1;
		transform: translateY(-1px);
	}
	
	.action-icon {
		font-size: 1.5rem;
		padding: 0.5rem;
		background: white;
		border-radius: 0.375rem;
		box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
	}
	
	.action-content {
		flex: 1;
	}
	
	.action-label {
		font-weight: 600;
		color: #1e293b;
		margin-bottom: 0.25rem;
	}
	
	.action-description {
		font-size: 0.875rem;
		color: #64748b;
	}
	
	@media (max-width: 1024px) {
		.dashboard-content {
			grid-template-columns: 1fr;
		}
		
		.stats-grid {
			grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
		}
	}
	
	@media (max-width: 768px) {
		.stats-grid {
			grid-template-columns: 1fr;
		}
		
		.actions-grid {
			grid-template-columns: 1fr;
		}
		
		.dashboard-title {
			font-size: 1.5rem;
		}
	}
</style>
