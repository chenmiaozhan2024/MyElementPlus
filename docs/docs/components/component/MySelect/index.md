# MySelect 选择器

下拉选择器组件，提供选项选中、过滤搜索、远程搜索、一键清空等功能。支持键盘导航操作。

## 基本用法

通过 `modelValue` 和 `onUpdateModelValue` 实现双向数据绑定，`options` 传入下拉选项列表。

```tsx preview
import { MySelect } from '@my-element/components';
import { useState } from 'react';

const options = [
  { label: '选项一', value: '1' },
  { label: '选项二', value: '2' },
  { label: '选项三', value: '3' },
]

export default function Demo() {
  const [value, setValue] = useState('');
  return (
    <>
      <MySelect modelValue={value} onUpdateModelValue={setValue} options={options} placeholder="请选择" />
    </>
  );
}
```

## 清空选项

设置 `clearable` 属性后，选择选项且鼠标悬浮在输入框上时，会显示清空图标，点击即可清空当前选择。

设置 `onClear` 事件，清空选项时触发回调。

```tsx preview
import { MySelect } from '@my-element/components';
import { useState } from 'react';

const options = [
  { label: '选项一', value: '1' },
  { label: '选项二', value: '2' },
  { label: '选项三', value: '3' },
  { label: '选项四', value: '4', disabled: true },
]

export default function Demo2() {
  const [value, setValue] = useState('');
  return (
    <>
      <MySelect modelValue={value} onUpdateModelValue={setValue} options={options} placeholder="请选择" clearable />
    </>
  );
}
```

## 禁用状态

通过 `disabled` 属性禁用选择器。

通过 `options` 中 `disabled: true` 禁用特定选项。

```tsx preview
import { MySelect } from '@my-element/components';
import { useState } from 'react';

const options = [
  { label: '选项一', value: '1' },
  { label: '选项二', value: '2', disabled: true },
  { label: '选项三', value: '3' },
]

export default function Demo3() {
  return (
    <>
      <MySelect modelValue="1" options={options} placeholder="请选择" disabled />
    </>
  );
}
```

## 筛选搜索

设置 `filterable` 属性后，输入框变得可编辑，输入文字自动筛选选项。

```tsx preview
import { MySelect } from '@my-element/components';
import { useState } from 'react';

const options = [
  { label: '篮球', value: '1' },
  { label: '足球', value: '2' },
  { label: '羽毛球', value: '3' },
  { label: '乒乓球', value: '4' },
  { label: '网球', value: '5' },
  { label: '排球', value: '6' },
]

export default function Demo4() {
  const [value, setValue] = useState('');
  return (
    <>
      <MySelect modelValue={value} onUpdateModelValue={setValue} options={options} placeholder="请输入关键字搜索" clearable filterable />
    </>
  );
}
```

## 自定义过滤方法

通过 `filterMethod` 属性传入自定义过滤函数，支持更灵活的筛选逻辑。

```tsx preview
import { MySelect } from '@my-element/components';
import type { SelectOption } from '@my-element/components';
import { useState } from 'react';

const options = [
  { label: '篮球', value: 'basketball' },
  { label: '足球', value: 'football' },
  { label: '羽毛球', value: 'badminton' },
  { label: '乒乓球', value: 'tabletennis' },
  { label: '网球', value: 'tennis' },
  { label: '排球', value: 'volleyball' },
]

export default function Demo5() {
  const [value, setValue] = useState('');
  const filterMethod = (searchValue: string): SelectOption[] => {
    return options.filter(option => 
      option.value.toLowerCase().includes(searchValue.toLowerCase())
    );
  };
  return (
    <>
      <MySelect modelValue={value} onUpdateModelValue={setValue} options={options} placeholder="按 value 筛选" clearable filterable filterMethod={filterMethod} />
    </>
  );
}
```

## 远程搜索

设置 `remote` 和 `remoteMethod` 属性，实现远程搜索。输入时自动发起异步请求，并显示 loading 状态（防抖延迟 300ms）。

```tsx preview
import { MySelect } from '@my-element/components';
import type { SelectOption } from '@my-element/components';
import { useState, useCallback } from 'react';

const states = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California',
  'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia',
  'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas',
  'Kentucky', 'Louisiana', 'Maine', 'Maryland',
];

export default function Demo6() {
  const [value, setValue] = useState('');
  
  const remoteMethod = useCallback(async (searchValue: string): Promise<SelectOption[]> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return states
      .filter(s => s.toLowerCase().includes(searchValue.toLowerCase()))
      .map(s => ({ label: s, value: s }));
  }, []);

  return (
    <>
      <MySelect
        modelValue={value}
        onUpdateModelValue={setValue}
        placeholder="请输入州名搜索"
        clearable
        filterable
        remote
        remoteMethod={remoteMethod}
      />
    </>
  );
}
```

## 事件回调

通过 `onChange`、`onVisibleChange` 和 `onClear` 事件，监听选择、下拉切换和清空操作。

```tsx preview
import { MySelect } from '@my-element/components';
import { useState } from 'react';

const options = [
  { label: '选项一', value: '1' },
  { label: '选项二', value: '2' },
  { label: '选项三', value: '3' },
]

export default function Demo7() {
  const [value, setValue] = useState('');

  return (
    <>
      <MySelect
        modelValue={value}
        onUpdateModelValue={setValue}
        options={options}
        placeholder="请选择"
        clearable
        onChange={(v) => console.log('change:', v)}
        onVisibleChange={(v) => console.log('visible:', v)}
        onClear={() => console.log('cleared')}
      />
    </>
  );
}
```

## 键盘导航

下拉打开时（`filterable` 模式下），支持以下键盘操作：

- **ArrowDown / ArrowUp** - 上下切换高亮项，自动跳过禁用项
- **Enter** - 选中当前高亮项；下拉关闭时按 Enter 打开下拉
- **Escape** - 关闭下拉

## API

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| modelValue | `string` | - | 选中项的值（受控） |
| options | `SelectOption[]` | - | 下拉选项列表 |
| placeholder | `string` | - | 占位文本 |
| disabled | `boolean` | `false` | 是否禁用 |
| clearable | `boolean` | `false` | 是否可一键清空 |
| filterable | `boolean` | `false` | 是否可搜索过滤 |
| remote | `boolean` | `false` | 是否启用远程搜索 |
| remoteMethod | `(searchValue: string) => Promise<SelectOption[]>` | - | 远程搜索方法（启用 `remote` 时必传） |
| filterMethod | `(searchValue: string) => SelectOption[]` | - | 自定义本地过滤方法 |

### SelectOption

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| label | `string` | 选项显示文本 |
| value | `string` | 选项的值 |
| disabled | `boolean` | 是否禁用该选项 |

### 事件

| 事件名 | 类型 | 说明 |
| --- | --- | --- |
| onUpdateModelValue | `(value: string) => void` | 选中值变化时触发，用于双向绑定 |
| onChange | `(value: string) => void` | 选中值变化时触发 |
| onVisibleChange | `(visible: boolean) => void` | 下拉显示/隐藏状态变化时触发 |
| onClear | `() => void` | 清空选中值时触发 |
