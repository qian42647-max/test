# 在线工具集合

一组可在浏览器中直接使用的在线工具，涵盖视频、图片、AI、趣味与文本处理等类别。所有工具均为纯前端实现，无需后端服务。

## 工具清单

### 视频工具

| 工具 | 图标 | 说明 | 入口 |
| --- | --- | --- | --- |
| MP4 转 GIF | 🎬 | 将 MP4 视频转换为 GIF 动图，支持自定义参数与实时预览（热门工具） | `./mp4-to-gif/mp4-to-gif.html` |
| 在线录屏工具 | 🎬 | 浏览器内录制屏幕并下载 WebM 视频，无需安装插件（实用工具） | `./recording-screen/index.html` |

### 图片工具

| 工具 | 图标 | 说明 | 入口 |
| --- | --- | --- | --- |
| PNG 转 ICO | 🖼️ | PNG/JPG 等图片转 ICO 图标，支持多尺寸批量转换（常用工具） | `./png-to-ico/png-to-ico.html` |
| 图片分割工具 | 🖼️ | 按网格将图片分割成多张小图，支持九宫格等方式 | `./image-splitter/index.html` |
| 图片拼接工具 | 🔗 | 智能布局，自由拖拽、缩放、旋转图片，支持透明背景导出（创意工具） | `./image-merger/index.html` |

### AI 工具

| 工具 | 图标 | 说明 | 入口 |
| --- | --- | --- | --- |
| 手写数字识别 | ✍️ | 基于 CNN 模型的手写数字实时识别，完全离线运行（AI 深度学习） | `./handwriting-digit-recognition/index.html` |

### 趣味工具

| 工具 | 图标 | 说明 | 入口 |
| --- | --- | --- | --- |
| 在线抽奖工具 | 🎰 | 自定义中奖人数与速度的公平抽奖系统 | `./lucky-draw/index.html` |

### 文本工具

| 工具 | 图标 | 说明 | 入口 |
| --- | --- | --- | --- |
| 文字大小写转换 | 🔤 | 大小写、驼峰、下划线、短横线等命名格式互转（效率工具） | `./text-case-converter/index.html` |

## 目录结构

```
.
├── README.md
└── tools.js          # 工具清单数据 + 卡片渲染、分类/搜索筛选函数
```

每个工具对应一个独立目录，内含可直接打开的 `index.html`（或同名 HTML）页面。

## tools.js 使用说明

`tools.js` 维护所有工具的元数据，主要包含：

- `toolsData`：工具数据数组，每个条目字段如下：

  | 字段 | 说明 |
  | --- | --- |
  | `id` | 工具唯一标识 |
  | `icon` | 卡片显示的 emoji 图标 |
  | `badge` / `badgeStyle` | 角标文字与内联样式 |
  | `title` | 工具名称 |
  | `description` | 功能描述 |
  | `features` | 功能亮点列表 |
  | `link` | 工具页面入口路径 |
  | `techStack` | 使用的技术标签 |
  | `category` / `categoryName` | 分类标识与显示名称 |

- `createToolCard(tool, index)`：根据条目生成工具卡片 HTML，`index` 用于动画延迟。
- `getCategories()`：返回分类列表，首项为「全部」，其余从 `toolsData` 动态去重生成。
- `filterTools(category, searchQuery)`：按分类与关键词（匹配名称、描述、功能亮点、技术栈）筛选工具。

### 新增工具

在 `toolsData` 数组末尾追加一个新对象，填写上表中的字段即可；分类页与筛选逻辑会自动纳入新条目。
