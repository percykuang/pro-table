import { FC } from 'react';

import type { Meta, StoryObj } from '@storybook/react';

import { ProTable } from '../src';
import { useResizeableColumnPlugin } from '../src';

const meta = {
	title: 'Example/ResizeableTable',
	component: ProTable,
	parameters: {
		layout: 'padded'
	}
} satisfies Meta<typeof ProTable>;

export default meta;
type Story = StoryObj<typeof meta>;

// 基础拖拽列宽示例
const ResizeableColumnsDemo: FC = () => {
	const plugin = useResizeableColumnPlugin({ defaultWidth: 150 });

	const columns = [
		{
			title: '姓名',
			dataIndex: 'name',
			key: 'name',
			width: '120px'
		},
		{
			title: '年龄',
			dataIndex: 'age',
			key: 'age',
			width: '100px'
		},
		{
			title: '性别',
			dataIndex: 'sex',
			key: 'sex',
			width: '100px'
		},
		{
			title: '住址',
			dataIndex: 'address',
			key: 'address',
			width: '200px'
		},
		{
			title: '标签',
			dataIndex: 'tags',
			key: 'tags',
			width: '150px',
			render: (tags: string[]) => tags.join(', ')
		}
	];

	return (
		<ProTable
			dataSource={[
				{
					key: '1',
					name: '胡彦斌',
					age: 32,
					sex: '男',
					address: '西湖区湖底公园1号',
					tags: ['nice', 'developer']
				},
				{
					key: '2',
					name: '胡彦祖',
					age: 42,
					sex: '男',
					address: '西湖区湖底公园1号',
					tags: ['loser']
				},
				{
					key: '3',
					name: '李大嘴',
					age: 28,
					sex: '男',
					address: '西湖区湖底公园1号',
					tags: ['cool', 'teacher']
				}
			]}
			columns={columns}
			plugins={[plugin]}
			pagination={false}
		/>
	);
};

export const ResizeableColumns: Story = {
	render: () => <ResizeableColumnsDemo />
};

// 禁用某些列的拖拽
const DisabledColumnsDemo: FC = () => {
	const plugin = useResizeableColumnPlugin({
		defaultWidth: 150,
		disabledColumns: ['age'] // 禁用"年龄"列的拖拽
	});

	const columns = [
		{
			title: '姓名',
			dataIndex: 'name',
			key: 'name',
			width: 120
		},
		{
			title: '年龄（不可拖拽）',
			dataIndex: 'age',
			key: 'age',
			width: 100
		},
		{
			title: '住址',
			dataIndex: 'address',
			key: 'address',
			width: 200
		}
	];

	return (
		<div style={{ width: 800 }}>
			<ProTable
				dataSource={[
					{
						key: '1',
						name: '胡彦斌',
						age: 32,
						address: '西湖区湖底公园1号'
					},
					{
						key: '2',
						name: '胡彦祖',
						age: 42,
						address: '西湖区湖底公园1号'
					}
				]}
				columns={columns}
				plugins={[plugin]}
				pagination={false}
			/>
		</div>
	);
};

export const DisabledColumns: Story = {
	render: () => <DisabledColumnsDemo />
};

// 设置最小宽度
const MinWidthDemo: FC = () => {
	const plugin = useResizeableColumnPlugin({
		defaultWidth: 150,
		minWidth: 80 // 全局最小宽度 80px
	});

	const columns = [
		{
			title: '姓名（最小80px）',
			dataIndex: 'name',
			key: 'name',
			width: 120
		},
		{
			title: '年龄（最小80px）',
			dataIndex: 'age',
			key: 'age',
			width: 100
		},
		{
			title: '住址（最小80px）',
			dataIndex: 'address',
			key: 'address',
			width: 200
		}
	];

	return (
		<div style={{ width: 800 }}>
			<ProTable
				dataSource={[
					{
						key: '1',
						name: '胡彦斌',
						age: 32,
						address: '西湖区湖底公园1号'
					},
					{
						key: '2',
						name: '胡彦祖',
						age: 42,
						address: '西湖区湖底公园1号'
					}
				]}
				columns={columns}
				plugins={[plugin]}
				pagination={false}
			/>
		</div>
	);
};

export const MinWidth: Story = {
	render: () => <MinWidthDemo />
};

// 每一列设置不同的最小宽度
const DifferentMinWidthDemo: FC = () => {
	const plugin = useResizeableColumnPlugin({
		defaultWidth: 150
	});

	const columns = [
		{
			title: '姓名（最小100px）',
			dataIndex: 'name',
			key: 'name',
			width: 150,
			minWidth: 100 // 第一列最小宽度 100px
		},
		{
			title: '年龄（最小120px）',
			dataIndex: 'age',
			key: 'age',
			width: 120,
			minWidth: 120 // 第二列最小宽度 120px
		},
		{
			title: '性别（最小80px）',
			dataIndex: 'sex',
			key: 'sex',
			width: 100,
			minWidth: 80 // 第三列最小宽度 80px
		},
		{
			title: '住址（最小150px）',
			dataIndex: 'address',
			key: 'address',
			width: 200,
			minWidth: 150 // 第四列最小宽度 150px
		}
	];

	return (
		<div style={{ width: 800 }}>
			<p style={{ marginBottom: 16, color: '#666' }}>
				尝试拖拽各列到最小宽度，每列都有不同的限制
			</p>
			<ProTable
				dataSource={[
					{
						key: '1',
						name: '胡彦斌',
						age: 32,
						sex: '男',
						address: '西湖区湖底公园1号'
					},
					{
						key: '2',
						name: '胡彦祖',
						age: 42,
						sex: '男',
						address: '西湖区湖底公园1号'
					}
				]}
				columns={columns}
				plugins={[plugin]}
				pagination={false}
			/>
		</div>
	);
};

export const DifferentMinWidth: Story = {
	render: () => <DifferentMinWidthDemo />
};

// 混合配置：全局 + 列级别
const MixedConfigDemo: FC = () => {
	const plugin = useResizeableColumnPlugin({
		defaultWidth: 150,
		minWidth: 50 // 全局默认最小宽度 50px
	});

	const columns = [
		{
			title: '姓名（最小100px）',
			dataIndex: 'name',
			key: 'name',
			width: 120,
			minWidth: 100 // 覆盖全局配置
		},
		{
			title: '年龄（不可拖拽）',
			dataIndex: 'age',
			key: 'age',
			width: 100,
			resizable: false // 禁用拖拽
		},
		{
			title: '住址（使用全局50px）',
			dataIndex: 'address',
			key: 'address',
			width: 200
			// 未指定 minWidth，使用全局配置 50px
		}
	];

	return (
		<div style={{ width: 800 }}>
			<ProTable
				dataSource={[
					{
						key: '1',
						name: '胡彦斌',
						age: 32,
						address: '西湖区湖底公园1号'
					},
					{
						key: '2',
						name: '胡彦祖',
						age: 42,
						address: '西湖区湖底公园1号'
					}
				]}
				columns={columns}
				plugins={[plugin]}
				pagination={false}
			/>
		</div>
	);
};

export const MixedConfig: Story = {
	render: () => <MixedConfigDemo />
};
