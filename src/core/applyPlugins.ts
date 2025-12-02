import { TableProps } from 'antd';
import { ColumnsType } from 'antd/es/table';

import { Plugin, PluginContext } from '@/types';

/**
 * 应用插件的配置选项
 */
export interface ApplyPluginsOptions<T = any> {
	/** 插件列表 */
	plugins: Array<Plugin<T>>;
	/** 列配置 */
	columns?: ColumnsType<T>;
	/** 组件配置 */
	components?: TableProps<T>['components'];
	/** 设置表格总宽度的回调 */
	setTableWidth?: (width: number) => void;
}

/**
 * 应用插件的返回结果
 */
export interface ApplyPluginsResult<T = any> {
	columns: ColumnsType<T>;
	components?: TableProps<T>['components'];
	/** 是否需要固定表格宽度 */
	shouldFixTableWidth: boolean;
}

/**
 * 应用插件到表格配置
 * @param options 应用插件的配置选项
 * @returns 增强后的表格配置
 */
export function applyPlugins<T = any>(
	options: ApplyPluginsOptions<T>
): ApplyPluginsResult<T> {
	const { plugins, columns, components, setTableWidth } = options;

	let context: PluginContext<T> = {
		columns: columns || [],
		components,
		setTableWidth
	};

	// 标记是否需要固定表格宽度
	let shouldFixTableWidth = false;

	// 依次应用每个插件
	plugins.forEach((plugin) => {
		const result = plugin.apply(context);

		// 如果任一插件需要固定表格宽度
		if (result.fixTableWidth) {
			shouldFixTableWidth = true;
		}

		// 合并插件返回的结果
		context = {
			...context,
			columns: result.columns || context.columns,
			components: {
				...context.components,
				...result.components,
				header: {
					...context.components?.header,
					...result.components?.header
				}
			},
			setTableWidth
		};
	});

	return {
		columns: context.columns,
		components: context.components,
		shouldFixTableWidth
	};
}
