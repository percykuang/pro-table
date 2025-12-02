import { useCallback, useMemo, useState } from 'react';

import { ResizeableTitle } from '@/components/ResizeableTitle';
import { Plugin, PluginContext, PluginResult } from '@/types';
import { getTableWidth } from '@/utils';

/**
 * 列宽拖拽插件配置
 */
export interface ResizeableColumnPluginConfig {
	/** 默认列宽 */
	defaultWidth?: number;
	/** 全局最小列宽 */
	minWidth?: number;
	/** 禁用拖拽的列（通过 dataIndex 指定） */
	disabledColumns?: string[];
}

/**
 * 扩展的列配置类型（支持拖拽配置）
 */
export interface ResizeableColumnType {
	/** 是否可拖拽，默认 true */
	resizable?: boolean;
	/** 该列的最小宽度 */
	minWidth?: number;
}

/**
 * 获取列的唯一标识 key
 */
const getColumnKey = (dataIndex: any): string => {
	if (Array.isArray(dataIndex)) {
		return dataIndex.join('.');
	}
	return String(dataIndex);
};

/**
 * 解析列宽为数值
 * @param width 列宽配置（支持字符串 '120px' 或数字 120）
 * @param defaultWidth 默认宽度
 * @returns 列宽数值
 */
const parseColumnWidth = (
	width: string | number | undefined,
	defaultWidth: number
): number => {
	if (!width) {
		return defaultWidth;
	}

	if (typeof width === 'number') {
		return width;
	}

	// 解析字符串形式的宽度，如 '120px'
	const parsed = parseInt(width, 10);
	return isNaN(parsed) ? defaultWidth : parsed;
};

/**
 * 查找最后一个有效列的索引
 */
const findLastValidColumnIndex = (columns: any[]): number => {
	const validIndices: number[] = [];

	columns.forEach((col, idx) => {
		// 跳过分组列和没有 dataIndex 的列
		if (!('children' in col) && col.dataIndex) {
			validIndices.push(idx);
		}
	});

	return validIndices.length > 0 ? validIndices[validIndices.length - 1] : -1;
};

/**
 * 列宽拖拽插件 Hook
 * @param config 插件配置
 * @returns 插件实例
 */
export const useResizeableColumnPlugin = (
	config?: ResizeableColumnPluginConfig
): Plugin => {
	const {
		defaultWidth = 120,
		minWidth: globalMinWidth = 50,
		disabledColumns = []
	} = config || {};

	// 存储拖拽后的列宽
	const [columnWidths, setColumnWidths] = useState<Record<string, number>>({});

	// 处理列宽调整
	const handleColumnResize = useCallback((dataIndex: string, width: number) => {
		setColumnWidths((prev) => ({
			...prev,
			[dataIndex]: width
		}));
	}, []);

	const plugin = useMemo<Plugin>(
		() => ({
			name: 'resizeable-column',
			apply: (context: PluginContext): PluginResult => {
				const { columns, setTableWidth } = context;

				// 创建拖拽停止处理函数
				const createResizeStopHandler =
					(dataIndex: string, minWidth: number) =>
					(_: any, { size }: any) => {
						const newWidth = Math.max(size.width, minWidth);
						handleColumnResize(dataIndex, newWidth);
					};

				// 找到最后一个有效列（最后一列禁用拖拽）
				const lastValidColumnIndex = findLastValidColumnIndex(columns);

				// 增强列配置
				const enhancedColumns = columns.map((column, index) => {
					// 跳过分组列
					if ('children' in column) {
						return column;
					}

					// 跳过没有 dataIndex 的列
					if (!column.dataIndex) {
						return column;
					}

					const key = getColumnKey(column.dataIndex);

					// 获取列宽：优先使用拖拽后的宽度，其次使用配置的宽度，最后使用默认宽度
					const widthNumber =
						columnWidths[key] ?? parseColumnWidth(column.width, defaultWidth);

					// 检查该列是否禁用拖拽
					const columnConfig = column as ResizeableColumnType;
					const isDisabled =
						columnConfig.resizable === false ||
						disabledColumns.includes(key) ||
						index === lastValidColumnIndex;

					// 禁用拖拽的列：仅设置固定宽度
					if (isDisabled) {
						return {
							...column,
							width: `${widthNumber}px`
						};
					}

					// 启用拖拽的列：设置宽度并添加拖拽处理
					const columnMinWidth = columnConfig.minWidth ?? globalMinWidth;

					return {
						...column,
						width: `${widthNumber}px`,
						onHeaderCell: () => ({
							width: widthNumber,
							minWidth: columnMinWidth,
							onResizeStop: createResizeStopHandler(key, columnMinWidth)
						})
					};
				});

				// 计算并设置表格总宽度
				const totalWidth = getTableWidth(enhancedColumns);
				setTableWidth?.(totalWidth);

				return {
					columns: enhancedColumns,
					components: {
						header: {
							cell: ResizeableTitle
						}
					},
					// 需要固定表格宽度，避免响应式拉伸
					fixTableWidth: true
				};
			}
		}),
		[
			defaultWidth,
			globalMinWidth,
			disabledColumns,
			columnWidths,
			handleColumnResize
		]
	);

	return plugin;
};
