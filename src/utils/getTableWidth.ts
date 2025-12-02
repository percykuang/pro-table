/**
 * 计算表格宽度
 */
export const getTableWidth = (columns: any[] = []): number => {
	let totalWidth = 0;

	const calculateWidth = (cols: any[]) => {
		cols.forEach((col) => {
			// 处理分组列
			if ('children' in col && Array.isArray(col.children)) {
				calculateWidth(col.children);
				return;
			}

			// 计算单列宽度
			if (col.width) {
				const width =
					typeof col.width === 'string' ? parseInt(col.width, 10) : col.width;
				totalWidth += width;
			}
		});
	};

	calculateWidth(columns);
	return totalWidth;
};
