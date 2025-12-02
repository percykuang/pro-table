# ProTable

基于 Ant Design Table 的增强表格组件，提供灵活的插件系统和开箱即用的功能。

## ✨ 特性

- 🔌 **插件化架构** - 灵活的插件系统，轻松扩展表格功能
- 📏 **列宽拖拽** - 支持拖拽调整列宽，拖拽过程显示指示线
- 🎯 **TypeScript 支持** - 完整的类型定义
- 🎨 **自定义样式** - 基于 Ant Design，易于定制
- ⚡ **Tree Shaking** - 按需加载，优化打包体积

## 📦 安装

```bash
# pnpm
pnpm add @your-org/pro-table

# npm
npm install @your-org/pro-table

# yarn
yarn add @your-org/pro-table
```

## 🚀 快速开始

```tsx
import { ProTable, useResizeableColumnPlugin } from '@your-org/pro-table';

function App() {
  const resizePlugin = useResizeableColumnPlugin();

  const columns = [
    {
      title: '姓名',
      dataIndex: 'name',
      width: '120px', // 使用字符串形式才能启用拖拽
    },
    {
      title: '年龄',
      dataIndex: 'age',
      width: '100px',
    },
  ];

  const dataSource = [
    { key: '1', name: '张三', age: 32 },
    { key: '2', name: '李四', age: 28 },
  ];

  return (
    <ProTable
      columns={columns}
      dataSource={dataSource}
      plugins={[resizePlugin]}
    />
  );
}
```

## 📖 核心概念

### 插件系统

ProTable 采用插件化架构，所有扩展功能都通过插件实现。

#### 插件接口

```typescript
interface Plugin<T = any> {
  name: string;
  apply: (context: PluginContext<T>) => PluginResult<T>;
}

interface PluginContext<T = any> {
  columns: ColumnsType<T>;
  components?: TableProps<T>['components'];
  setTableWidth?: (width: number) => void;
}

interface PluginResult<T = any> {
  columns?: ColumnsType<T>;
  components?: TableProps<T>['components'];
  fixTableWidth?: boolean; // 是否需要固定表格宽度
}
```

#### 创建自定义插件

```typescript
import { Plugin } from '@your-org/pro-table';

export const useMyPlugin = (): Plugin => {
  return {
    name: 'my-plugin',
    apply: (context) => {
      // 增强列配置
      const enhancedColumns = context.columns.map(col => ({
        ...col,
        // 自定义逻辑
      }));

      return {
        columns: enhancedColumns,
      };
    },
  };
};
```

## 🎯 列宽拖拽插件

### 基本用法

```tsx
import { ProTable, useResizeableColumnPlugin } from '@your-org/pro-table';

function MyTable() {
  const resizePlugin = useResizeableColumnPlugin({
    defaultWidth: 150,  // 默认列宽
    minWidth: 50,       // 全局最小宽度
  });

  const columns = [
    {
      title: '姓名',
      dataIndex: 'name',
      width: '120px', // ⚠️ 必须使用字符串形式
    },
    {
      title: '年龄',
      dataIndex: 'age',
      width: '100px',
    },
  ];

  return <ProTable columns={columns} plugins={[resizePlugin]} />;
}
```

### 配置选项

```typescript
interface ResizeableColumnPluginConfig {
  /** 默认列宽，默认 120 */
  defaultWidth?: number;
  /** 全局最小列宽，默认 50 */
  minWidth?: number;
  /** 禁用拖拽的列（通过 dataIndex 指定） */
  disabledColumns?: string[];
}
```

### 列级别配置

```typescript
interface ResizeableColumnType {
  /** 是否可拖拽，默认 true */
  resizable?: boolean;
  /** 该列的最小宽度 */
  minWidth?: number;
}

const columns = [
  {
    title: '姓名',
    dataIndex: 'name',
    width: '120px',
    minWidth: 100, // 列级别最小宽度
  },
  {
    title: '年龄',
    dataIndex: 'age',
    width: '100px',
    resizable: false, // 禁用该列拖拽
  },
];
```

### 高级示例

#### 1. 禁用特定列的拖拽

```tsx
const plugin = useResizeableColumnPlugin({
  disabledColumns: ['age', 'address'], // 禁用年龄和地址列
});
```

#### 2. 设置不同的最小宽度

```tsx
const plugin = useResizeableColumnPlugin({
  minWidth: 50, // 全局最小宽度
});

const columns = [
  {
    title: '姓名',
    dataIndex: 'name',
    width: '150px',
    minWidth: 100, // 覆盖全局配置
  },
  {
    title: '年龄',
    dataIndex: 'age',
    width: '120px',
    minWidth: 80,
  },
  {
    title: '地址',
    dataIndex: 'address',
    width: '200px',
    // 使用全局最小宽度 50
  },
];
```

#### 3. 混合配置

```tsx
const plugin = useResizeableColumnPlugin({
  defaultWidth: 150,
  minWidth: 50,
  disabledColumns: ['status'],
});

const columns = [
  {
    title: '姓名',
    dataIndex: 'name',
    width: '120px',
    minWidth: 100,
  },
  {
    title: '年龄',
    dataIndex: 'age',
    width: '100px',
    resizable: false, // 通过列配置禁用
  },
  {
    title: '状态',
    dataIndex: 'status',
    width: '100px',
    // 通过插件配置禁用
  },
  {
    title: '地址',
    dataIndex: 'address',
    width: '200px',
  },
];
```

### 重要说明

⚠️ **列宽必须使用字符串形式**

```tsx
// ✅ 正确 - 使用字符串形式
const columns = [
  { title: '姓名', dataIndex: 'name', width: '120px' },
];

// ❌ 错误 - 数字形式不会启用拖拽
const columns = [
  { title: '姓名', dataIndex: 'name', width: 120 },
];
```

这是因为数字形式的宽度会导致表格响应式拉伸。使用字符串形式 `'120px'` 可以确保列宽固定，拖拽功能才能正常工作。

### 拖拽行为

- **拖拽过程**：显示蓝色指示线，跟随鼠标移动，不改变实际列宽
- **松开鼠标**：指示线消失，列宽更新到拖拽位置
- **最后一列**：自动禁用拖拽功能
- **最小宽度限制**：无法拖拽到小于设置的最小宽度

## 🔧 API

### ProTable Props

继承自 Ant Design Table 的所有 Props，额外添加：

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| plugins | 插件列表 | `Plugin[]` | `[]` |

### useResizeableColumnPlugin

列宽拖拽插件 Hook。

**参数：**

```typescript
useResizeableColumnPlugin(config?: ResizeableColumnPluginConfig): Plugin
```

**配置项：**

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| defaultWidth | 默认列宽 | `number` | `120` |
| minWidth | 全局最小列宽 | `number` | `50` |
| disabledColumns | 禁用拖拽的列 | `string[]` | `[]` |

## 💻 开发

### 安装依赖

```bash
pnpm install
```

### 开发模式

```bash
pnpm run dev
```

### 构建

```bash
pnpm run build
```

### Storybook

```bash
pnpm run storybook
```

## 📝 开发计划

- [ ] 列排序插件
- [ ] 列固定插件
- [ ] 列筛选插件
- [ ] 虚拟滚动插件
- [ ] 可编辑单元格插件

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 License

MIT
