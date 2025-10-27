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

《九州古今》是一个面向中小学生的中国地理与历史助教系统。基于 ModelScope 推理 API 与 Qwen3-VL 多模态模型，为地理山河、历史事件与人物学习提供“结构化讲解 + 看图训练 + 组合型知识”的互动体验。系统采用纯前端实现，开箱即用。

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

- 四大主题：山河壮阔、古今逸闻、传奇人物、历史上的今天
- 人物实例卡片：展示历史人物的生平与贡献
- 历史上的今天：组合展示历史事件、地理知识与人物故事
- 一键生成：快速生成 Markdown 格式的学习笔记
- Markdown 渲染：支持用户上传 Markdown 文件并渲染为网页
- 自动伸缩输入框：根据输入内容动态调整高度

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

## 注意事项

- 本地运行时，请确保浏览器允许加载本地文件。
- 上传图片时，建议使用清晰度较高的图片以获得更好的识别效果。
- 样式文件加载顺序：`styles.css` 应在其他自定义样式之前加载。

## 技术栈

- HTML5
- CSS3
- JavaScript (ES6+)
- ModelScope API
- Qwen/Qwen3-VL-30B-A3B-Instruct 模型

## 开发说明

项目采用模块化结构，将样式、逻辑和结构分离，便于维护和扩展：

- `index.html` - 页面结构
- `src/css/styles.css` - 样式文件
- `src/js/app.js` - 业务逻辑

## License

Apache License 2.0