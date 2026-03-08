# Math Video Generator

AI 数学视频讲解生成工作流 - 从数学题目到视频讲解的完整流程。

## 功能特点

- **题目分析**: 自动分析数学题目，生成详细的解题步骤
- **智能分镜**: 将解题过程转化为可视化分镜设计
- **语音合成**: 使用 Edge TTS 生成自然流畅的中文语音
- **视频渲染**: 使用 Remotion 生成高质量动画视频
- **自动化流程**: 全流程自动化，只需输入题目即可生成视频

## 工作流程

```
输入数学题目
    ↓
┌─────────────────┐
│  Step 1: 分析   │ → 生成 analyzeProblem.md
└─────────────────┘
    ↓
┌─────────────────┐
│  Step 2: 分镜   │ → 生成 storyboard.json
└─────────────────┘
    ↓
┌─────────────────┐
│  Step 3: 语音   │ → 生成 audio/*.mp3
└─────────────────┘
    ↓
┌─────────────────┐
│  Step 4: 渲染   │ → 生成 video.mp4
└─────────────────┘
    ↓
┌─────────────────┐
│  Step 5: 输出   │ → 输出最终视频
└─────────────────┘
    ↓
┌─────────────────┐
│  Step 6: 清理   │ → 清理临时文件
└─────────────────┘
```

## 使用方法

### 安装skill

```bash
npx skills add https://github.com/dbfu/math-video-generator
```

### 调用 Skill

在 Claude Code 中使用以下命令调用此 Skill：

```bash
/math-video-generator
```

然后输入你要讲解的数学题目即可。

## 技术栈

- **AI 模型**: Claude API (用于题目分析和分镜设计)
- **语音合成**: Microsoft Edge TTS (zh-CN-XiaoxiaoNeural)
- **视频渲染**: [Remotion](https://www.remotion.dev/) (React 动画视频框架)
- **编程语言**: TypeScript

## 项目结构

```bash
math-video-generator/
├── SKILL.md                    # Skill 定义文件
├── README.md                   # 项目说明
└── assets/
    └── remotion-project/       # Remotion 视频模板项目
        ├── src/
        │   ├── Composition.tsx # 视频合成配置
        │   └── MathVideo.tsx   # 视频组件
        ├── package.json
        └── tsconfig.json
```

## 示例题目

**输入**: 三年级有198人，每条船最多坐8人，所有同学一起划船，至少需要多少条船？

**输出**: 生成包含解题过程动画和语音讲解的视频

## 注意事项

1. 首次使用需要安装 Node.js 依赖
2. 视频渲染需要一定的计算资源
3. 生成的音频文件会保存到 `audio/` 目录
4. 最终视频输出到 `output/video.mp4`

## 相关文档

- [Remotion 官方文档](https://www.remotion.dev/docs)
- [Edge TTS 文档](https://github.com/Topthinking/node-edge-tts)
