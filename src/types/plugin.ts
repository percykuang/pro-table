import type { TableProps } from 'antd';
import type { ColumnsType } from 'antd/es/table';

/**
 * 插件上下文
 */
export interface PluginContext<T = any> {
	columns: ColumnsType<T>;
	components?: TableProps<T>['components'];
	/**
	 * 设置表格总宽度（用于 scroll.x）
	 */
	setTableWidth?: (width: number) => void;
}

/**
 * 插件返回值
 */
export interface PluginResult<T = any> {
	columns?: ColumnsType<T>;
	components?: TableProps<T>['components'];
	/**
	 * 是否需要固定表格宽度（避免响应式拉伸）
	 */
	fixTableWidth?: boolean;
}

/**
 * 插件接口
 */
export interface Plugin<T = any> {
	name: string;
	apply: (context: PluginContext<T>) => PluginResult<T>;
}
