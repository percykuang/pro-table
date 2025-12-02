# 状态管理设计思考

## 为什么不使用 zustand？

### 1. 多实例问题

一个页面可能有多个 ProTable，全局状态会冲突：

```tsx
// ❌ 问题：所有表格共享一个状态
const Page = () => {
  const plugin = useResizeableColumnPlugin();

  return (
    <>
      <ProTable id="table1" plugins={[plugin]} /> {/* 修改列宽 */}
      <ProTable id="table2" plugins={[plugin]} /> {/* 也会被影响 */}
    </>
  );
};
```

### 2. 如果确实需要持久化

**方案 A：使用 tableId 隔离**
```tsx
// 需要业务传入唯一 ID
const plugin = useResizeableColumnPlugin({
  tableId: 'user-list-table', // 必须唯一
  persist: true
});

// zustand store 设计
const useColumnWidthStore = create(persist((set) => ({
  tables: {
    'user-list-table': { name: 120, age: 100 },
    'order-list-table': { orderId: 150, amount: 120 }
  }
})));
```

**缺点：**
- 业务需要手动管理 tableId
- 容易忘记或重复
- API 复杂度增加

**方案 B：混合方案（推荐）**
```tsx
// 插件内部用 useState 管理运行时状态
// 通过 localStorage 手动持久化
const useResizeableColumnPlugin = (config) => {
  const { tableId, persist } = config;

  // 初始化时从 localStorage 读取
  const [columnWidths, setColumnWidths] = useState(() => {
    if (persist && tableId) {
      const saved = localStorage.getItem(`table-width-${tableId}`);
      return saved ? JSON.parse(saved) : {};
    }
    return {};
  });

  // 变化时保存到 localStorage
  const handleResize = (key, width) => {
    setColumnWidths(prev => {
      const next = { ...prev, [key]: width };
      if (persist && tableId) {
        localStorage.setItem(`table-width-${tableId}`, JSON.stringify(next));
      }
      return next;
    });
  };
};
```

### 3. 当前设计的优势

**✅ 完全隔离，无冲突**
```tsx
// 每个表格有独立状态
const Page = () => {
  const plugin1 = useResizeableColumnPlugin();
  const plugin2 = useResizeableColumnPlugin();

  return (
    <>
      <ProTable plugins={[plugin1]} /> {/* 独立状态 */}
      <ProTable plugins={[plugin2]} /> {/* 独立状态 */}
    </>
  );
};
```

**✅ 自动清理**
- 组件卸载时状态自动清理
- 无需手动管理生命周期

**✅ 简单直观**
- 无需学习额外的状态管理库
- 无需考虑状态冲突

## 结论

**不建议使用 zustand**，除非：
1. 需要持久化列宽设置
2. 需要跨页面共享列宽配置
3. 愿意接受 tableId 管理的复杂度

**当前 useState 方案是最优解**：
- 简单、隔离、无副作用
- 符合 React 最佳实践
- 满足 99% 的使用场景
