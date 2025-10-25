---
# 详细文档见https://modelscope.cn/docs/%E5%88%9B%E7%A9%BA%E9%57%B4%E5%8D%A1%E7%89%87
domain: #领域：cv/nlp/audio/multi-modal/AutoML
# - cv
tags: #自定义标签
-
datasets: #关联数据集
  evaluation:
  #- iic/ICDAR13_HCTR_Dataset
  test:
  #- iic/MTWI
  train:
  #- iic/SIBR
models: #关联模型
#- iic/ofa_ocr-recognition_general_base_zh

## 启动文件(若SDK为Gradio/Streamlit，默认为app.py, 若为Static HTML, 默认为index.html)
# deployspec:
#   entry_file: app.py
license: Apache License 2.0
---
# 九州古今 - 中小学中国地理历史助教

这是一个面向中小学的中国地理历史助教系统，基于ModelScope平台开发，使用Qwen/Qwen3-VL-30B-A3B-Instruct模型提供AI问答功能。

## 项目结构

```
.
├── README.md
├── index.html (主页面)
└── src/
    ├── css/
    │   └── styles.css (样式文件)
    └── js/
        └── app.js (应用逻辑)
```

## 功能特性

- 地理知识问答：可以询问中国各地的地理特征、气候、特产等
- 历史文化问答：可以了解中国各地的历史故事、文化传统等
- 图片识别问答：可以上传图片并询问与图片相关的问题
- 响应式设计：适配桌面端和移动端
- 多模态交互：支持纯文本和图片+文本的交互方式


点燃对神州大地的兴趣，让孩子开始对神州大地的历史故事和山川河流有探索欲。

- 山河壮阔：主要关于风景，地理的页面
- 古今逸闻：主要关于历史，历史事件的页面，主要为奇闻轶事
- 传奇人物：主要关于人物，人物的页面，主要为历史上的传奇人物


- 历史上的今天：在历史上的今天页面，可以是以上三个内容的组合。


## 快速开始

1. 克隆项目：
```bash
git clone https://www.modelscope.cn/studios/Datawhale/AI_assistant_Demo.git
```

2. 获取ModelScope API密钥：
   - 访问 [ModelScope官网](https://www.modelscope.cn/)
   - 登录账号并获取API密钥

3. 运行项目：
   - 打开 `index.html` 文件到浏览器中
   - 输入获取的API密钥
   - 开始与AI助教交互

## 使用示例

- "四川有什么好吃的？"
- "为什么新疆白天那么长？"
- "北京故宫的历史故事"
- "长江流域的地理特征"
- 上传图片 + "为我讲解图中的地理特征和历史发展"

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