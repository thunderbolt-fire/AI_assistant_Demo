---
# 详细文档见https://modelscope.cn/docs/%E5%88%9B%E7%A9%BA%E9%57%B4%E5%8D%A1%E7%89%87
domain: multi-modal
tags:
- education
- geography
- history
- chat
datasets:
  evaluation: []
  test: []
  train: []
models:
- Qwen/Qwen3-VL-30B-A3B-Instruct
## 启动文件(若SDK为Gradio/Streamlit，默认为app.py, 若为Static HTML，默认为index.html)
# deployspec:
#   entry_file: index.html
license: Apache License 2.0
---
# 九州古今 - 中小学中国地理历史助教

《九州古今》是一个面向中小学生的中国地理与历史助教系统。基于 ModelScope 推理 API 与 Qwen3-VL 多模态模型和 FLUX.1-Krea-dev 文生图模型，为地理山河、历史事件与人物学习提供趣味性的互动体验，激发学生对历史、地理的好奇心。系统采用纯前端实现，开箱即用。

## 项目结构

```
.
├── README.md
├── index.html (主页面)
└── src/
    ├── css/
    │   └── styles.css (样式文件)
        └── background.css (重置样式)
    └── js/
        └── app.js (应用逻辑)
```

## 功能特性

**四大主题功能**

- ⛰️ 山河壮阔
  - 地形、气候与风景名胜的学习卡片：三级阶梯、三大自然区、省域速览、看图说地理训练
  - 一键生成“山河画卷”：调用图像生成 API（异步轮询），自动在聊天区内嵌展示


- 📜 古今逸闻
  - 趣味化历史内容：离奇案件小剧场、名人逸事也有梗、古代冷知识问答、自然异象与误会
  - 侧重讲故事与科普结合，提高阅读兴趣；点击建议卡快速生成适龄内容

- 🧭 传奇人物
  - 人物“四格卡片”：生平线索、关键事件、地理关联、影响评价，结构化学习
  - 预置人物卡片（汉文帝、孔子、王阳明、徐霞客），支持“一键详细讲解”
  - 支持人物对比、人物与工程/交通的主题拓展

- 🗓️ 历史上的今天
  - 一键生成今日主题：自动组合自然地理+历史事件（时间线+地点）+相关人物卡片
  - 提供示例提示词，可直接发送或编辑，快速搭建课堂导入或复习提纲

## 技术栈

- 前端：原生 HTML5 + CSS3（background.css）+ JavaScript (ES6)
- 无障碍与交互：ARIA roles（tablist/tab、aria-selected）、键盘可达
- 网络与安全：Fetch API、Promise/async-await、错误与异常处理、HTML 转义
- AI 能力：
  - Chat：ModelScope Chat Completions（Qwen/Qwen3-VL-30B-A3B-Instruct）
  - Image：ModelScope 图像生成（Qwen/Qwen-Image，异步任务轮询）


## 快速开始

1. 克隆项目：
```bash
git clone https://www.modelscope.cn/studios/Datawhale/AI_assistant_Demo.git
```

2. 获取 ModelScope API 密钥：
   - 访问 [ModelScope 官网](https://www.modelscope.cn/)
   - 登录账号并获取 API 密钥

3. 运行项目：
   - 打开 `index.html` 文件到浏览器中
   - 输入获取的 API 密钥
   - 开始与 AI 助教交互


## 开发说明

- 目录与文件
  - index.html：页面结构与四大分栏
  - app.js：业务逻辑（页面切换、sendMessage/callAIModel、自定义 Markdown 渲染、generateImage 轮询、generateLandscapeImage、消息渲染）
  - background.css：主题与布局样式
  - assets/：静态资源（图片等）
- 关键逻辑
  - 页面路由：.nav-tab 与 data-page 的切换
  - 聊天流：用户消息 → 接口请求 → 机器人消息/错误提示 → 自动滚动
  - 生图流程：提交任务 → 轮询 /v1/tasks/{task_id} → 成功后渲染图片
  - Markdown 渲染：标题/加粗/斜体/列表/链接/行内代码的纯 JS 转换
- 扩展指引
  - 新增主题/卡片：在对应 section 添加 .suggestion-card 并在事件委托中处理
  - 接入新模型：调整 callAIModel 或 generateImage 的请求体与解析逻辑
  - 风格定制：在 background.css 覆盖变量与组件样式
- 运行与联调
  - 本地静态服务（Windows）：在项目根目录运行
    - PowerShell: python -m http.server 8000


## License

Apache License 2.0