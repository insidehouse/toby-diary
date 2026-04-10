# Toby 的个人网站

一个为美短猫 Toby 制作的简约现代风格个人网站。

## 功能特点

- **个人资料展示**: 展示 Toby 的基本信息、性格特点、饮食偏好等
- **照片画廊**: 精美的照片展示墙，点击可查看大图
- **日常记录**: 记录 Toby 的日常趣事和成长瞬间
- **响应式设计**: 完美适配手机、平板和电脑

## 使用方法

### 1. 添加 Toby 的照片

将 Toby 的照片放入 `images` 文件夹，并按以下命名：

- `toby-main.jpg` - 主页面的大头照（推荐尺寸：400x400px）
- `toby-1.jpg` 到 `toby-6.jpg` - 照片墙的图片（推荐尺寸：600x600px）

如果没有照片，网站会显示占位符。

### 2. 修改个人信息

编辑 `index.html` 文件，找到以下部分并修改：

- **年龄**: 在 `<span class="stat-text">年龄待添加</span>` 处修改
- **关于 Toby**: 修改"个性特点"、"饮食偏好"、"特殊技能"卡片中的内容
- **日常记录**: 修改现有的日记条目或通过网页界面添加新记录

### 3. 打开网站

直接双击 `index.html` 文件即可在浏览器中打开网站。

## 文件结构

```
toby-website/
├── index.html          # 主页面
├── css/
│   └── style.css      # 样式文件
├── js/
│   └── script.js      # 交互脚本
├── images/            # 图片文件夹
│   ├── toby-main.jpg  # 主照片
│   └── toby-1.jpg     # 画廊照片
└── README.md          # 说明文档
```

## 交互功能

- **平滑滚动**: 点击导航菜单会平滑滚动到对应部分
- **图片灯箱**: 点击照片墙的图片可查看大图，按 ESC 或点击关闭按钮退出
- **添加日记**: 点击"添加新记录"按钮可以添加新的日常记录

## 自定义配色

如需修改网站配色，编辑 `css/style.css` 文件中的 `:root` 部分：

```css
:root {
    --primary-color: #ff6b6b;      /* 主色调 */
    --secondary-color: #4ecdc4;    /* 次色调 */
    --text-dark: #2d3436;          /* 深色文字 */
    --text-light: #636e72;         /* 浅色文字 */
    --bg-light: #f8f9fa;           /* 背景色 */
}
```

## 部署到网络

如需将网站发布到互联网，可以使用以下免费服务：

- **GitHub Pages**: 上传到 GitHub 仓库并启用 Pages 功能
- **Netlify**: 拖放文件夹即可部署
- **Vercel**: 快速部署静态网站

## 技术栈

- HTML5
- CSS3 (响应式设计、Grid、Flexbox)
- JavaScript (原生 ES6+)

## 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge

---

用 ❤️ 为 Toby 制作
