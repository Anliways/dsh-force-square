# dsh-force-square

强制直角。把 DeepSeek Harness 界面里每一个圆角压成直角。

## 为什么

直角主题（终末地、PRTS、黑客终端）只直了大面：按钮、标签、输入框是直的，
但头像、进度条、小图标、滚动条还带着弧度。本插件是修正层，不是皮肤：
一行全局 CSS 归零所有 `border-radius`，与任何主题叠加使用。

窗口外框的圆角是操作系统给 Electron 窗口的，不在 CSS 管辖范围内，改不了。

## 效果

![主页](screenshot.png)

![会话页](screenshot-session.png)

![设置页](screenshot-settings.png)

![插件页](screenshot-plugins.png)

![对话页](screenshot-chat.png)

## 安装

在 dsh 里：插件 → 添加插件，填入：

```
github:Anliways/dsh-force-square
```

或命令行：

```sh
dsh plugin --profile desktop add github:Anliways/dsh-force-square
```

装完刷新页面（Cmd+R）生效。停用或卸载即恢复圆角。

## 原理

```css
*, *::before, *::after {
  border-radius: 0 !important;
}
```

纯客户端注入，不改官方文件，不发网络请求，零依赖。

## License

MIT
