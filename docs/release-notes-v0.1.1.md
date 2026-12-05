# PixConvert Windows v0.1.1 发布说明

- **发布日期**：2026-12-05
- **适用平台**：Windows 10 / 11（64 位）
- **安装包**：PixConvert_0.1.1_x64-setup.exe（23.5 MB）
- **下载地址**：https://github.com/Kwin985/PixConvert-Releases/releases/download/v0.1.1/PixConvert_0.1.1_x64-setup.exe
- **SHA256**：`3B7437696B169FA766B5489FDFC97B10C08138F851B2AFEEB84C0EBC6D1712B7`

本次更新合并 40 余项功能、性能与修复改动，是自 v0.1.0 以来规模最大的一次升级。

## 本次亮点

1. **全新编辑工作台**：新增图层合成、图层蒙版与 ICC 色彩管理链路，编辑能力全面升级
2. **美颜与对比预览**：新增磨皮、美白滤镜与美颜预设，以及原图 / 处理后对比预览滑块
3. **性能大幅提升**：JPEG 编码器升级、缩略图/预览改用 DCT 缩放解码、核心算法全面并行化，大图处理更快、内存占用更低
4. **工具箱增强**：OCR 升级为 RapidOCR（PP-OCRv6）离线引擎，新增 PDF 文字提取、直方图分析、blur/hue 滤镜，批量任务支持进度与取消
5. **更稳定、更轻量**：修复 19 项审计问题与多类竞态缺陷，安装包由约 29 MB 缩减至 23.5 MB

## 新增功能

- **编辑工作台**：图层合成、图层蒙版、ICC 色彩管理链路
- **美颜工具**：磨皮美白滤镜与美颜预设
- **对比预览**：原图 / 处理后对比滑块，效果前后一目了然
- **工具箱**：PDF 文字提取、直方图分析、批量裁剪
- **滤镜扩展**：新增 blur / hue 滤镜
- **动图工具**：支持进度显示与取消，GIF 抽帧进度显示总帧数
- **OCR 引擎**：由 tesseract.js 升级为 RapidOCR（PP-OCRv6），离线识别更准更快，并完成工具箱全分辨率改造
- **HEIC 解码**：前端解码移至 Web Worker 后台线程，界面不再卡顿
- **系统集成**：从资源管理器打开图片时自动加载首图预览

## 性能优化

- JPEG 编码器换用 `jpeg-encoder`，编码更快更稳定
- 缩略图、实时预览底图、直方图分析、元数据清理全面改用 JPEG DCT 缩放解码，大图加载显著加快
- 文档扫描：增强按行并行 + 彩色 LUT、透视校正并行、预览缩放解码
- 抠图后处理、图层合成与旋转、全局色相、EXIF/旋转镜像、消除笔扩散等核心算法并行化
- 缩放输出直写缓冲区、工具链裁剪统一走 `crop_rgba`，减少内存拷贝
- JPEG / WebP 目标体积压缩采用代理搜索，命中最优体积更快更准
- 证件照保存中间图封顶 1800px，降低大图内存占用
- HSL 分通道查表与蒙版采样预计算
- 主题选择显著性并行、水印直写
- 前端解码改用 img 光栅化

## 问题修复

- 修复 19 项审计问题：崩溃隔离、OOM 防护、动图帧时长、OCR worker 与预览竞态等
- 修复预览加载与转换的异步竞态、原生拖放与批次收尾问题
- 解码前增加像素预检，输出文件更安全
- 修复取消后的结果提示与 PDF 取消语义
- 修复 HEIC 像素预检与生产 CSP 兼容问题
- 移除未使用的 fs 插件并收紧权限，配置生产 CSP

## 升级说明

直接下载并覆盖安装旧版本即可，设置与本地数据保留。系统要求：Windows 10 / 11（64 位）。

---

## English Summary

**PixConvert v0.1.1 for Windows (64-bit) — 23.5 MB installer**

Highlights:

- New editing workspace with layers, masks and an ICC color pipeline
- Skin-smoothing / whitening filters, beauty presets, and a before/after comparison slider
- Major performance work: new JPEG encoder, DCT-scaled decoding for thumbnails and previews, parallelized document scan, matting, layer compositing and more
- Toolbox upgrades: RapidOCR (PP-OCRv6) offline OCR, PDF text extraction, histogram analysis, blur/hue filters, unified progress and cancel for batch tasks
- 19 audit bug fixes, race-condition and safety fixes, production CSP
- Installer size reduced from ~29 MB to 23.5 MB

Download: https://github.com/Kwin985/PixConvert-Releases/releases/download/v0.1.1/PixConvert_0.1.1_x64-setup.exe

SHA256: `3B7437696B169FA766B5489FDFC97B10C08138F851B2AFEEB84C0EBC6D1712B7`
