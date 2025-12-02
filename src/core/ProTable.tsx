import { useCallback, useEffect, useMemo, useState } from 'react';

import { Table, TableProps } from 'antd';

import { Plugin } from '@/types';
import { getTableWidth } from '@/utils';

import { applyPlugins } from './applyPlugins';

export interface ProTableProps<T = any> extends TableProps<T> {
	/**
	 * 插件列表
	 */
	plugins?: Array<Plugin<T>>;
}

/**
 * 增强版表格组件，支持插件系统
 */
export const ProTable = <T extends object = any>(props: ProTableProps<T>) => {
	const {
		plugins = [],
		columns,
		components,
		scroll,
		style,
		...restProps
	} = props;

	// 初始表格宽度（基于列配置计算）
	const [initialTableWidth, setInitialTableWidth] = useState<number>(0);
	// 动态表格宽度（插件可以更新）
	const [tableWidth, setTableWidth] = useState<number>(0);

	// 计算初始表格宽度
	useEffect(() => {
		const width = getTableWidth(columns);
		setInitialTableWidth(width);
	}, [columns]);

	// 提供给插件的表格宽度更新函数
	const handleSetTableWidth = useCallback((width: number) => {
		setTableWidth(width);
	}, []);

	// 应用所有插件
	const enhancedContext = useMemo(
		() =>
			applyPlugins({
				plugins,
				columns,
				components,
				setTableWidth: handleSetTableWidth
			}),
		[plugins, columns, components, handleSetTableWidth]
	);

	// 合并 scroll 配置
	const finalScroll = useMemo(() => {
		if (tableWidth > 0) {
			return { ...scroll, x: tableWidth };
		}
		return scroll;
	}, [scroll, tableWidth]);

	// 合并 style：只在插件需要时才设置固定宽度
	const finalStyle = useMemo(() => {
		if (enhancedContext.shouldFixTableWidth && initialTableWidth > 0) {
			return { ...style, width: initialTableWidth };
		}
		return style;
	}, [style, enhancedContext.shouldFixTableWidth, initialTableWidth]);

	return (
		<Table<T>
			{...restProps}
			style={finalStyle}
			columns={enhancedContext.columns}
			components={enhancedContext.components}
			scroll={finalScroll}
			bordered
		/>
	);
};
