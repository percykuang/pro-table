import { FC, useEffect, useState } from 'react';

import { Resizable, ResizableProps } from 'react-resizable';

import './index.css';

export interface ResizeableTitleProps {
	/** 拖拽中的回调（可选） */
	onResize?: ResizableProps['onResize'];
	/** 拖拽结束的回调 */
	onResizeStop?: ResizableProps['onResizeStop'];
	/** 列宽 */
	width?: number;
	/** 最小宽度 */
	minWidth?: number;
	/** 其他 th 属性 */
	[key: string]: any;
}

/**
 * 可调整大小的表头单元格组件
 */
export const ResizeableTitle: FC<ResizeableTitleProps> = (props) => {
	const { onResize, onResizeStop, width, minWidth = 50, ...restProps } = props;

	// 拖拽时的临时宽度，用于 Resizable 组件
	const [resizingWidth, setResizingWidth] = useState(width ?? 0);
	// 是否正在拖拽
	const [isDragging, setIsDragging] = useState(false);

	// 同步外部 width 变化到 resizingWidth
	useEffect(() => {
		if (!isDragging && width !== undefined) {
			setResizingWidth(width);
		}
	}, [width, isDragging]);

	// 如果没有宽度配置，返回普通的 th
	if (!width) {
		return <th {...restProps} />;
	}

	const handleResize: ResizableProps['onResize'] = (e, data) => {
		// 拖拽过程中更新临时宽度，用于移动拖拽手柄和指示线
		setResizingWidth(data.size.width);

		if (!isDragging) {
			setIsDragging(true);
			// 添加全局拖拽样式
			document.body.classList.add('resizing-column');
		}

		onResize?.(e, data);
	};

	const handleResizeStop: ResizableProps['onResizeStop'] = (e, data) => {
		// 停止拖拽时才真正更新列宽
		setIsDragging(false);
		// 移除全局拖拽样式
		document.body.classList.remove('resizing-column');
		onResizeStop?.(e, data);
	};

	return (
		<Resizable
			width={resizingWidth}
			height={0}
			onResize={handleResize}
			onResizeStop={handleResizeStop}
			minConstraints={[minWidth, 0]}
			draggableOpts={{ enableUserSelectHack: false }}
			handle={
				<span
					className="react-resizable-handle"
					onClick={(e) => e.stopPropagation()}
				/>
			}
		>
			<th {...restProps}>
				{restProps.children}
				{/* 拖拽指示线 */}
				{isDragging && (
					<div
						className="resize-indicator-line"
						style={{ left: `${resizingWidth}px` }}
					/>
				)}
			</th>
		</Resizable>
	);
};
