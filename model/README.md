# 《夜宴》主题：南唐时期的服饰及社会生活

一个以《韩熙载夜宴图》为切入点的主题网站，展示南唐时期的服饰文化与社会生活。

## 项目结构

```
├── index.html              # 主页面
├── css/
│   └── style.css           # 样式文件
├── js/
│   └── main.js             # 交互逻辑
├── images/                 # 图片资源目录
├── 3dmodels/               # 3D模型目录
├── start_server.bat        # 启动服务器脚本（Windows）
├── http_server.ps1         # PowerShell HTTP服务器
└── README.md               # 项目说明文档
```

## 技术栈

- **前端**: HTML5, CSS3, JavaScript
- **3D渲染**: Three.js (WebGL)
- **响应式设计**: CSS媒体查询
- **服务器**: 内置PowerShell HTTP服务器

## 功能特点

1. **3D模型展示**: 使用Three.js实现《韩熙载夜宴图》场景的3D渲染
2. **历史背景介绍**: 详细介绍南唐时期的历史文化背景
3. **服饰文化展示**: 展示南唐时期的男装、女装及配饰特点
4. **人物介绍**: 介绍夜宴图中的主要人物
5. **服饰花纹展示**: 展示当时的服饰布料和花纹
6. **互动游戏**: 服饰搭配挑战游戏
7. **响应式设计**: 适配不同设备尺寸

## 使用方法

### 本地运行

1. 双击运行 `start_server.bat`
2. 在浏览器中访问 `http://localhost:8000`

### 手动启动

1. 打开命令提示符或PowerShell
2. 导航到项目根目录
3. 运行PowerShell HTTP服务器：
   ```powershell
   powershell -ExecutionPolicy Bypass -File http_server.ps1
   ```
4. 在浏览器中访问 `http://localhost:8000`

## 浏览器兼容性

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 开发说明

### 添加新内容

1. **图片资源**: 放入 `images/` 目录
2. **3D模型**: 放入 `3dmodels/` 目录（支持GLTF/GLB格式）
3. **样式修改**: 编辑 `css/style.css`
4. **功能扩展**: 编辑 `js/main.js`

### 自定义配置

- 服务器端口: 在 `http_server.ps1` 中修改 `$port` 变量
- 配色方案: 在 `css/style.css` 中修改CSS变量
- 3D模型: 在 `js/main.js` 中修改 `init3DModel()` 函数

## 部署

1. 将整个项目目录上传到Web服务器
2. 确保服务器支持静态文件服务
3. 根据服务器配置调整文件路径（如有需要）

## 注意事项

- 3D模型功能需要浏览器支持WebGL
- 建议使用现代浏览器获得最佳体验
- 部分图片资源需要根据实际情况替换

## 许可证

© 2023 《夜宴》主题网站. 保留所有权利.
