'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import {
  INDUSTRIES,
  STYLES,
  COLOR_PALETTES,
  LAYOUT_PATTERNS,
  type Industry,
  type LogoStyle,
  type ColorPalette,
  type LogoConfig,
  type LayoutPattern,
  renderLogo,
  generateLogoVariations,
} from './lib/logo-generator';

type AppView = 'landing' | 'generator' | 'results' | 'editor';

export default function Home() {
  const [view, setView] = useState<AppView>('landing');
  const [brandName, setBrandName] = useState('');
  const [slogan, setSlogan] = useState('');
  const [industry, setIndustry] = useState<Industry>('科技');
  const [style, setStyle] = useState<LogoStyle>('现代简约');
  const [palette, setPalette] = useState<ColorPalette>(COLOR_PALETTES[0]);
  const [logos, setLogos] = useState<LogoConfig[]>([]);
  const [selectedLogo, setSelectedLogo] = useState<LogoConfig | null>(null);
  const [editFontSize, setEditFontSize] = useState(36);
  const [editIconSize, setEditIconSize] = useState(45);
  const [editSpacing, setEditSpacing] = useState(8);
  const [editSlogan, setEditSlogan] = useState('');
  const [mockupBg, setMockupBg] = useState<'dark' | 'light' | 'pattern'>('dark');
  const [showPremiumModal, setShowPremiumModal] = useState(false);

  const canvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);
  const editorCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const mockupCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleGenerate = useCallback(() => {
    if (!brandName.trim()) return;
    const variations = generateLogoVariations(brandName, industry, style, palette, slogan || undefined);
    setLogos(variations);
    setView('results');
  }, [brandName, industry, style, palette, slogan]);

  // Render logos on canvases
  useEffect(() => {
    if (view === 'results') {
      logos.forEach((config, idx) => {
        const canvas = canvasRefs.current[idx];
        if (canvas) {
          canvas.width = 400;
          canvas.height = 300;
          renderLogo(canvas, config);
        }
      });
    }
  }, [view, logos]);

  // Render editor canvas
  useEffect(() => {
    if (view === 'editor' && selectedLogo) {
      const canvas = editorCanvasRef.current;
      if (canvas) {
        canvas.width = 500;
        canvas.height = 400;
        const editConfig: LogoConfig = {
          ...selectedLogo,
          fontSize: editFontSize,
          iconSize: editIconSize,
          spacing: editSpacing,
          slogan: editSlogan || selectedLogo.slogan,
        };
        renderLogo(canvas, editConfig);
      }
    }
  }, [view, selectedLogo, editFontSize, editIconSize, editSpacing, editSlogan]);

  // Render mockup
  useEffect(() => {
    if (view === 'editor' && selectedLogo) {
      const canvas = mockupCanvasRef.current;
      if (canvas) {
        canvas.width = 600;
        canvas.height = 400;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Background
        if (mockupBg === 'dark') {
          ctx.fillStyle = '#0f0f1a';
          ctx.fillRect(0, 0, 600, 400);
        } else if (mockupBg === 'light') {
          ctx.fillStyle = '#f8fafc';
          ctx.fillRect(0, 0, 600, 400);
        } else {
          // Pattern
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(0, 0, 600, 400);
          ctx.fillStyle = '#334155';
          for (let x = 0; x < 600; x += 30) {
            for (let y = 0; y < 400; y += 30) {
              if ((x + y) % 60 === 0) {
                ctx.fillRect(x, y, 15, 15);
              }
            }
          }
        }

        // Render logo on mockup
        const editConfig: LogoConfig = {
          ...selectedLogo,
          fontSize: editFontSize,
          iconSize: editIconSize,
          spacing: editSpacing,
          slogan: editSlogan || selectedLogo.slogan,
        };
        const tmpCanvas = document.createElement('canvas');
        tmpCanvas.width = 500;
        tmpCanvas.height = 400;
        renderLogo(tmpCanvas, editConfig);
        ctx.drawImage(tmpCanvas, 50, 0, 500, 400);
      }
    }
  }, [view, selectedLogo, editFontSize, editIconSize, editSpacing, editSlogan, mockupBg]);

  const handleDownload = useCallback((free: boolean) => {
    if (free) {
      // Download with watermark
      const canvas = document.createElement('canvas');
      canvas.width = 800;
      canvas.height = 600;
      const config: LogoConfig = {
        ...selectedLogo!,
        fontSize: editFontSize,
        iconSize: editIconSize,
        spacing: editSpacing,
        slogan: editSlogan || selectedLogo?.slogan,
      };
      renderLogo(canvas, config);

      // Add watermark
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = 'rgba(255,255,255,0.15)';
        ctx.font = '14px system-ui';
        ctx.textAlign = 'right';
        ctx.fillText('Made with LogoForge', canvas.width - 15, canvas.height - 15);
      }

      const link = document.createElement('a');
      link.download = `${brandName || 'logo'}-watermark.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } else {
      setShowPremiumModal(true);
    }
  }, [selectedLogo, editFontSize, editIconSize, editSpacing, editSlogan, brandName]);

  return (
    <div className="min-h-screen" style={{ background: '#0a0a1a' }}>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50" style={{ background: 'rgba(10,10,26,0.9)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(139,92,246,0.15)' }}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('landing')}>
            <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 16 }}>
              LF
            </div>
            <span className="text-lg font-bold gradient-text">LogoForge</span>
          </div>
          <div className="flex items-center gap-4">
            {view !== 'landing' && (
              <button className="btn-secondary text-sm" onClick={() => setView('landing')}>首页</button>
            )}
            {view !== 'generator' && view !== 'results' && (
              <button className="btn-primary text-sm" onClick={() => setView('generator')}>开始创作</button>
            )}
          </div>
        </div>
      </nav>

      {/* Landing Page */}
      {view === 'landing' && (
        <div>
          {/* Hero */}
          <section className="min-h-screen flex items-center justify-center relative overflow-hidden" style={{ paddingTop: 80 }}>
            <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(139,92,246,0.15) 0%, transparent 70%)' }} />
            <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20" style={{ background: 'radial-gradient(circle, #8b5cf6, transparent)', filter: 'blur(80px)' }} />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full opacity-20" style={{ background: 'radial-gradient(circle, #3b82f6, transparent)', filter: 'blur(80px)' }} />

            <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
              <div className="inline-block mb-6 px-4 py-2 rounded-full text-sm" style={{ background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.3)', color: '#8b5cf6' }}>
                ✨ AI 驱动 · 秒级生成 · 专业品质
              </div>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                <span className="gradient-text">AI 智能Logo</span>
                <br />一键生成
              </h1>
              <p className="text-xl mb-10 max-w-2xl mx-auto" style={{ color: '#94a3b8' }}>
                输入品牌名称，选择行业和风格，瞬间生成6种专业Logo方案。无需设计经验，人人都是设计师。
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <button className="btn-primary text-lg px-8 py-4" onClick={() => setView('generator')}>
                  🚀 免费开始
                </button>
                <button className="btn-secondary text-lg px-8 py-4" onClick={() => {
                  document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
                }}>
                  了解更多
                </button>
              </div>

              {/* Live Demo Preview */}
              <div className="mt-16 glass-card p-6 max-w-3xl mx-auto">
                <div className="text-sm mb-4" style={{ color: '#94a3b8' }}>实时演示</div>
                <div className="grid grid-cols-3 gap-3">
                  {[0, 1, 2, 3, 4, 5].map(i => (
                    <div key={i} className="rounded-lg overflow-hidden" style={{ aspectRatio: '4/3', background: COLOR_PALETTES[i % 6].bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <DemoLogo palette={COLOR_PALETTES[i % 6]} index={i} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Features */}
          <section id="features" className="py-24 px-6">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl font-bold text-center mb-4 gradient-text">核心功能</h2>
              <p className="text-center mb-16" style={{ color: '#94a3b8' }}>从创意到成品，只需要几步</p>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { icon: '🎨', title: '6种布局风格', desc: '图标左文字、图标上文字、纯文字、徽章、字母标记、花字组合，涵盖所有主流Logo样式' },
                  { icon: '🏭', title: '10大行业适配', desc: '科技、餐饮、教育、电商、健康、金融、时尚、旅游、娱乐等，自动匹配行业图标和色彩' },
                  { icon: '✏️', title: '自由编辑', desc: '调整字体大小、图标大小、间距，添加标语，在深色/浅色/图案背景实时预览效果' },
                  { icon: '🎯', title: '6种配色方案', desc: '紫蓝渐变、热力橙红、翡翠绿意、深海蓝调、玫瑰金粉、暗夜黑金，总有一款适合你' },
                  { icon: '📐', title: 'Canvas 精准渲染', desc: '基于Canvas API矢量级渲染，确保每个Logo在任何尺寸下都清晰锐利' },
                  { icon: '💾', title: '高清导出', desc: '免费版带水印导出，¥9.9解锁高清无水印PNG，满足商用需求' },
                ].map((f, i) => (
                  <div key={i} className="glass-card p-6 hover:border-purple-500/40 transition-all duration-300">
                    <div className="text-3xl mb-4">{f.icon}</div>
                    <h3 className="text-lg font-bold mb-2">{f.title}</h3>
                    <p className="text-sm" style={{ color: '#94a3b8' }}>{f.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Pricing */}
          <section className="py-24 px-6" style={{ background: 'rgba(18,18,42,0.5)' }}>
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-bold text-center mb-4 gradient-text">简单定价</h2>
              <p className="text-center mb-16" style={{ color: '#94a3b8' }}>免费生成，按需付费下载</p>
              <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
                <div className="glass-card p-8 text-center">
                  <h3 className="text-2xl font-bold mb-2">免费版</h3>
                  <div className="text-4xl font-bold mb-6 gradient-text">¥0</div>
                  <ul className="text-left space-y-3 mb-8" style={{ color: '#94a3b8' }}>
                    <li className="flex items-center gap-2"><span style={{ color: '#10b981' }}>✓</span> 无限生成Logo</li>
                    <li className="flex items-center gap-2"><span style={{ color: '#10b981' }}>✓</span> 6种布局方案</li>
                    <li className="flex items-center gap-2"><span style={{ color: '#10b981' }}>✓</span> 自由编辑调整</li>
                    <li className="flex items-center gap-2"><span style={{ color: '#10b981' }}>✓</span> 带水印下载</li>
                  </ul>
                  <button className="btn-secondary w-full" onClick={() => setView('generator')}>开始使用</button>
                </div>
                <div className="glass-card p-8 text-center relative" style={{ borderColor: 'rgba(139,92,246,0.5)' }}>
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold" style={{ background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)', color: 'white' }}>推荐</div>
                  <h3 className="text-2xl font-bold mb-2">高级版</h3>
                  <div className="text-4xl font-bold mb-6 gradient-text">¥9.9<span className="text-base font-normal" style={{ color: '#94a3b8' }}>/次</span></div>
                  <ul className="text-left space-y-3 mb-8" style={{ color: '#94a3b8' }}>
                    <li className="flex items-center gap-2"><span style={{ color: '#10b981' }}>✓</span> 包含免费版全部功能</li>
                    <li className="flex items-center gap-2"><span style={{ color: '#10b981' }}>✓</span> 无水印高清PNG</li>
                    <li className="flex items-center gap-2"><span style={{ color: '#10b981' }}>✓</span> SVG矢量格式</li>
                    <li className="flex items-center gap-2"><span style={{ color: '#10b981' }}>✓</span> 商用授权</li>
                  </ul>
                  <button className="btn-primary w-full" onClick={() => setView('generator')}>立即解锁</button>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="py-24 px-6">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-4xl font-bold text-center mb-16 gradient-text">常见问题</h2>
              {[
                { q: 'LogoForge是免费的吗？', a: '是的！生成和编辑Logo完全免费。只有下载高清无水印版本需要付费（¥9.9/次）。' },
                { q: '生成的Logo可以商用吗？', a: '免费版下载的Logo带有水印，适合预览和测试。购买高级版后即可获得无水印高清文件，可用于商业用途。' },
                { q: '支持哪些Logo样式？', a: '我们支持6种主流布局：图标+文字、图标在上、纯文字、徽章风格、字母标记、花字组合。配合5种设计风格和6种配色方案，可以生成数十种不同效果。' },
                { q: '需要安装任何软件吗？', a: '完全不需要！LogoForge运行在浏览器中，打开网页即可使用，支持所有现代浏览器。' },
              ].map((item, i) => (
                <div key={i} className="glass-card p-6 mb-4">
                  <h3 className="font-bold mb-2 text-lg">{item.q}</h3>
                  <p style={{ color: '#94a3b8' }}>{item.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Footer */}
          <footer className="py-12 px-6 text-center" style={{ borderTop: '1px solid rgba(139,92,246,0.15)' }}>
            <div className="flex items-center justify-center gap-2 mb-4">
              <div style={{ width: 24, height: 24, background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 10 }}>
                LF
              </div>
              <span className="font-bold gradient-text">LogoForge</span>
            </div>
            <p style={{ color: '#94a3b8', fontSize: 14 }}>© 2026 LogoForge. AI 驱动的专业Logo生成工具。</p>
          </footer>
        </div>
      )}

      {/* Generator Form */}
      {view === 'generator' && (
        <div className="max-w-4xl mx-auto px-6" style={{ paddingTop: 100, paddingBottom: 60 }}>
          <h1 className="text-3xl font-bold text-center mb-2 gradient-text">创建你的Logo</h1>
          <p className="text-center mb-10" style={{ color: '#94a3b8' }}>填写以下信息，AI将为你生成6种专业Logo方案</p>

          <div className="glass-card p-8">
            {/* Brand Name */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">品牌名称 *</label>
              <input
                type="text"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="输入你的品牌名称..."
                className="w-full px-4 py-3 rounded-xl text-white outline-none transition-all duration-200"
                style={{ background: 'rgba(10,10,26,0.6)', border: '1px solid rgba(139,92,246,0.2)', fontSize: 16 }}
                onFocus={(e) => e.target.style.borderColor = '#8b5cf6'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(139,92,246,0.2)'}
              />
            </div>

            {/* Slogan */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">标语/口号（可选）</label>
              <input
                type="text"
                value={slogan}
                onChange={(e) => setSlogan(e.target.value)}
                placeholder="输入品牌标语..."
                className="w-full px-4 py-3 rounded-xl text-white outline-none transition-all duration-200"
                style={{ background: 'rgba(10,10,26,0.6)', border: '1px solid rgba(139,92,246,0.2)' }}
                onFocus={(e) => e.target.style.borderColor = '#8b5cf6'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(139,92,246,0.2)'}
              />
            </div>

            {/* Industry */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">行业类型</label>
              <div className="flex flex-wrap gap-2">
                {INDUSTRIES.map((ind) => (
                  <button
                    key={ind}
                    onClick={() => setIndustry(ind)}
                    className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                    style={{
                      background: industry === ind ? 'linear-gradient(135deg, #8b5cf6, #3b82f6)' : 'rgba(139,92,246,0.1)',
                      color: industry === ind ? 'white' : '#94a3b8',
                      border: `1px solid ${industry === ind ? 'transparent' : 'rgba(139,92,246,0.2)'}`,
                    }}
                  >
                    {ind}
                  </button>
                ))}
              </div>
            </div>

            {/* Style */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">设计风格</label>
              <div className="flex flex-wrap gap-2">
                {STYLES.map((s) => (
                  <button
                    key={s}
                    onClick={() => setStyle(s)}
                    className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                    style={{
                      background: style === s ? 'linear-gradient(135deg, #8b5cf6, #3b82f6)' : 'rgba(139,92,246,0.1)',
                      color: style === s ? 'white' : '#94a3b8',
                      border: `1px solid ${style === s ? 'transparent' : 'rgba(139,92,246,0.2)'}`,
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Palette */}
            <div className="mb-8">
              <label className="block text-sm font-semibold mb-2">配色方案</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {COLOR_PALETTES.map((p) => (
                  <button
                    key={p.name}
                    onClick={() => setPalette(p)}
                    className="p-3 rounded-xl transition-all duration-200 text-left"
                    style={{
                      background: palette.name === p.name ? 'rgba(139,92,246,0.2)' : 'rgba(10,10,26,0.4)',
                      border: `2px solid ${palette.name === p.name ? '#8b5cf6' : 'rgba(139,92,246,0.15)'}`,
                    }}
                  >
                    <div className="flex gap-1 mb-2">
                      {[p.primary, p.secondary, p.accent].map((c, i) => (
                        <div key={i} className="rounded-full" style={{ width: 20, height: 20, background: c }} />
                      ))}
                    </div>
                    <span className="text-xs" style={{ color: '#94a3b8' }}>{p.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Button */}
            <button
              className="btn-primary w-full text-lg py-4"
              onClick={handleGenerate}
              disabled={!brandName.trim()}
              style={{ opacity: brandName.trim() ? 1 : 0.5 }}
            >
              🎨 生成 Logo（6种方案）
            </button>
          </div>
        </div>
      )}

      {/* Results */}
      {view === 'results' && (
        <div className="max-w-6xl mx-auto px-6" style={{ paddingTop: 100, paddingBottom: 60 }}>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold gradient-text">生成完成</h1>
              <p style={{ color: '#94a3b8' }}>为「{brandName}」生成了6种Logo方案，点击任意方案进行编辑</p>
            </div>
            <button className="btn-secondary" onClick={() => setView('generator')}>← 重新生成</button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {logos.map((config, idx) => (
              <div
                key={idx}
                className="glass-card overflow-hidden cursor-pointer transition-all duration-300 hover:scale-[1.02]"
                style={{ border: '1px solid rgba(139,92,246,0.2)' }}
                onClick={() => {
                  setSelectedLogo(config);
                  setEditFontSize(config.fontSize);
                  setEditIconSize(config.iconSize);
                  setEditSpacing(config.spacing);
                  setEditSlogan(config.slogan || '');
                  setView('editor');
                }}
              >
                <canvas
                  ref={(el) => { canvasRefs.current[idx] = el; }}
                  width={400}
                  height={300}
                  className="w-full"
                  style={{ aspectRatio: '4/3' }}
                />
                <div className="p-3 flex items-center justify-between">
                  <span className="text-xs" style={{ color: '#94a3b8' }}>
                    {LAYOUT_PATTERNS[idx] === 'icon-left-text' && '图标+文字'}
                    {LAYOUT_PATTERNS[idx] === 'icon-above-text' && '图标在上方'}
                    {LAYOUT_PATTERNS[idx] === 'text-only-styled' && '纯文字风格'}
                    {LAYOUT_PATTERNS[idx] === 'badge-style' && '徽章风格'}
                    {LAYOUT_PATTERNS[idx] === 'lettermark' && '字母标记'}
                    {LAYOUT_PATTERNS[idx] === 'monogram' && '花字组合'}
                  </span>
                  <span className="text-xs px-2 py-1 rounded-md" style={{ background: 'rgba(139,92,246,0.15)', color: '#8b5cf6' }}>
                    点击编辑 →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Editor */}
      {view === 'editor' && selectedLogo && (
        <div className="max-w-6xl mx-auto px-6" style={{ paddingTop: 100, paddingBottom: 60 }}>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold gradient-text">编辑Logo</h1>
              <p style={{ color: '#94a3b8' }}>调整参数，实时预览效果</p>
            </div>
            <button className="btn-secondary" onClick={() => setView('results')}>← 返回方案</button>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Controls */}
            <div className="glass-card p-6 space-y-6">
              <h3 className="font-bold text-lg">调整参数</h3>

              <div>
                <label className="block text-sm mb-2" style={{ color: '#94a3b8' }}>字体大小: {editFontSize}</label>
                <input type="range" min={16} max={64} value={editFontSize} onChange={(e) => setEditFontSize(Number(e.target.value))}
                  className="w-full" style={{ accentColor: '#8b5cf6' }} />
              </div>

              <div>
                <label className="block text-sm mb-2" style={{ color: '#94a3b8' }}>图标大小: {editIconSize}</label>
                <input type="range" min={20} max={80} value={editIconSize} onChange={(e) => setEditIconSize(Number(e.target.value))}
                  className="w-full" style={{ accentColor: '#8b5cf6' }} />
              </div>

              <div>
                <label className="block text-sm mb-2" style={{ color: '#94a3b8' }}>间距: {editSpacing}</label>
                <input type="range" min={2} max={24} value={editSpacing} onChange={(e) => setEditSpacing(Number(e.target.value))}
                  className="w-full" style={{ accentColor: '#8b5cf6' }} />
              </div>

              <div>
                <label className="block text-sm mb-2" style={{ color: '#94a3b8' }}>标语/口号</label>
                <input
                  type="text"
                  value={editSlogan}
                  onChange={(e) => setEditSlogan(e.target.value)}
                  placeholder="添加标语..."
                  className="w-full px-3 py-2 rounded-lg text-white outline-none"
                  style={{ background: 'rgba(10,10,26,0.6)', border: '1px solid rgba(139,92,246,0.2)' }}
                />
              </div>

              {/* Color palette quick switch */}
              <div>
                <label className="block text-sm mb-2" style={{ color: '#94a3b8' }}>切换配色</label>
                <div className="flex gap-2">
                  {COLOR_PALETTES.map((p) => (
                    <button
                      key={p.name}
                      onClick={() => setSelectedLogo({ ...selectedLogo, palette: p })}
                      className="rounded-full transition-transform hover:scale-110"
                      style={{
                        width: 28,
                        height: 28,
                        background: `linear-gradient(135deg, ${p.primary}, ${p.secondary})`,
                        border: selectedLogo.palette.name === p.name ? '2px solid white' : '2px solid transparent',
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <button className="btn-primary w-full" onClick={() => handleDownload(false)}>
                  ⭐ 高清下载 (¥9.9)
                </button>
                <button className="btn-secondary w-full" onClick={() => handleDownload(true)}>
                  📥 免费下载（含水印）
                </button>
              </div>
            </div>

            {/* Logo Preview */}
            <div className="glass-card p-6 flex flex-col items-center justify-center">
              <h3 className="font-bold mb-4">Logo 预览</h3>
              <canvas
                ref={editorCanvasRef}
                width={500}
                height={400}
                className="rounded-xl w-full"
                style={{ maxWidth: 500 }}
              />
            </div>

            {/* Mockup Preview */}
            <div className="glass-card p-6 flex flex-col items-center">
              <h3 className="font-bold mb-4">场景预览</h3>
              <div className="flex gap-2 mb-4">
                {(['dark', 'light', 'pattern'] as const).map((bg) => (
                  <button
                    key={bg}
                    onClick={() => setMockupBg(bg)}
                    className="px-3 py-1 rounded-lg text-xs font-medium transition-all"
                    style={{
                      background: mockupBg === bg ? 'linear-gradient(135deg, #8b5cf6, #3b82f6)' : 'rgba(139,92,246,0.1)',
                      color: mockupBg === bg ? 'white' : '#94a3b8',
                    }}
                  >
                    {bg === 'dark' ? '深色' : bg === 'light' ? '浅色' : '图案'}
                  </button>
                ))}
              </div>
              <canvas
                ref={mockupCanvasRef}
                width={600}
                height={400}
                className="rounded-xl w-full"
                style={{ maxWidth: 600 }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Premium Modal */}
      {showPremiumModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.7)' }}>
          <div className="glass-card p-8 max-w-md w-full text-center" style={{ borderColor: 'rgba(139,92,246,0.4)' }}>
            <div className="text-5xl mb-4">⭐</div>
            <h2 className="text-2xl font-bold mb-2 gradient-text">解锁高清下载</h2>
            <p className="mb-6" style={{ color: '#94a3b8' }}>
              仅需 ¥9.9，即可获得无水印高清PNG + SVG矢量文件，支持商用授权
            </p>
            <div className="glass-card p-4 mb-6">
              <div className="text-3xl font-bold gradient-text mb-1">¥9.9</div>
              <div className="text-xs" style={{ color: '#94a3b8' }}>一次性付费 · 无水印 · 商用授权</div>
            </div>
            <div className="space-y-3">
              <button className="btn-primary w-full" onClick={() => {
                // Simulate premium download
                const canvas = document.createElement('canvas');
                canvas.width = 1200;
                canvas.height = 900;
                const config: LogoConfig = {
                  ...selectedLogo!,
                  fontSize: editFontSize,
                  iconSize: editIconSize,
                  spacing: editSpacing,
                  slogan: editSlogan || selectedLogo?.slogan,
                };
                renderLogo(canvas, config);
                const link = document.createElement('a');
                link.download = `${brandName || 'logo'}-hd.png`;
                link.href = canvas.toDataURL('image/png');
                link.click();
                setShowPremiumModal(false);
              }}>
                💳 立即购买 ¥9.9
              </button>
              <button className="btn-secondary w-full" onClick={() => setShowPremiumModal(false)}>稍后再说</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Demo Logo Component for landing page
function DemoLogo({ palette, index }: { palette: ColorPalette; index: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = 200;
    canvas.height = 150;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = palette.bg;
    ctx.fillRect(0, 0, 200, 150);

    const names = ['TechCo', 'Foodie', 'Learn+', 'Shop', 'MedX', 'FinPro'];
    const name = names[index % names.length];

    // Different layouts for demo
    if (index % 3 === 0) {
      // Icon + text
      ctx.fillStyle = palette.primary;
      ctx.beginPath();
      ctx.arc(55, 75, 20, 0, Math.PI * 2);
      ctx.globalAlpha = 0.3;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = palette.primary;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = palette.text;
      ctx.font = `bold 20px system-ui`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(name, 85, 75);
    } else if (index % 3 === 1) {
      // Center text with accent
      ctx.fillStyle = palette.primary;
      ctx.globalAlpha = 0.15;
      ctx.fillRect(40, 50, 120, 50);
      ctx.globalAlpha = 1;

      ctx.fillStyle = palette.text;
      ctx.font = `bold 22px system-ui`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(name, 100, 75);

      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(60, 100);
      ctx.lineTo(140, 100);
      ctx.stroke();
    } else {
      // Circle badge
      ctx.beginPath();
      ctx.arc(100, 65, 30, 0, Math.PI * 2);
      ctx.strokeStyle = palette.primary;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = palette.text;
      ctx.font = `bold 18px system-ui`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(name.charAt(0), 100, 65);

      ctx.font = `bold 16px system-ui`;
      ctx.fillText(name, 100, 115);
    }
  }, [palette, index]);

  return <canvas ref={canvasRef} width={200} height={150} className="w-full h-full" />;
}
