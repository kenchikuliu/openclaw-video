import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Sequence,
  Video,
  Audio,
  staticFile,
} from 'remotion';

const FONT = '-apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';

const BgVideo = ({ file, overlay = 'rgba(0,0,0,0.6)' }: { file: string; overlay?: string }) => (
  <AbsoluteFill>
    <Video
      src={staticFile(file)}
      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      muted
      loop
    />
    <AbsoluteFill style={{ background: overlay }} />
  </AbsoluteFill>
);

// Scene 1: Hook (0-150帧, 5s)
const HookScene = () => {
  const frame = useCurrentFrame();
  const exit = interpolate(frame, [125, 150], [1, 0], { extrapolateRight: 'clamp' });
  const t1o = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: 'clamp' });
  const t1y = interpolate(frame, [0, 18], [60, 0], { extrapolateRight: 'clamp' });
  const numO = interpolate(frame, [20, 40], [0, 1], { extrapolateRight: 'clamp' });
  const numS = interpolate(frame, [20, 45], [0.5, 1], { extrapolateRight: 'clamp' });
  const tag1O = interpolate(frame, [45, 65], [0, 1], { extrapolateRight: 'clamp' });
  const tag2O = interpolate(frame, [60, 80], [0, 1], { extrapolateRight: 'clamp' });
  const tag3O = interpolate(frame, [75, 95], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ opacity: exit }}>
      <BgVideo file="bg/bg1.mp4" overlay="rgba(0,0,0,0.65)" />
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', flexDirection: 'column', padding: '60px 48px', gap: 20 }}>
        <div style={{ opacity: t1o, transform: `translateY(${t1y}px)`, fontSize: 38, color: '#94a3b8', fontFamily: FONT, letterSpacing: 3 }}>
          🔥 出海独立开发真实案例
        </div>
        <div style={{ opacity: numO, transform: `scale(${numS})`, textAlign: 'center' }}>
          <div style={{ fontSize: 168, fontWeight: 900, fontFamily: FONT, background: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', lineHeight: 0.9 }}>$40K</div>
          <div style={{ fontSize: 48, fontWeight: 700, color: '#fbbf24', fontFamily: FONT, marginTop: 14 }}>单月营收</div>
        </div>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center', marginTop: 8 }}>
          {[{ o: tag1O, label: '零代码基础' }, { o: tag2O, label: '1年摸索' }, { o: tag3O, label: 'AI 出海' }].map((t, i) => (
            <div key={i} style={{ opacity: t.o, background: 'rgba(245,158,11,0.18)', border: '1px solid rgba(245,158,11,0.5)', borderRadius: 100, padding: '12px 32px', fontSize: 32, color: '#fcd34d', fontFamily: FONT, fontWeight: 600 }}>{t.label}</div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Scene 2: 为什么出海 (150-330帧, 6s)
const WhyScene = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const exit = interpolate(frame, [155, 180], [1, 0], { extrapolateRight: 'clamp' });
  const points = [
    { icon: '😩', label: '国内卷不动', desc: '60岁奶奶也在直播，辛苦钱' },
    { icon: '🌍', label: '出海全球用户', desc: '时间空间不受限，睡后收入' },
    { icon: '💰', label: '订阅制', desc: '用户×10，服务器费不会×10' },
    { icon: '🤖', label: 'AI 拉平门槛', desc: '零代码也能做产品，现在就是窗口期' },
  ];
  return (
    <AbsoluteFill style={{ opacity: enter * exit }}>
      <BgVideo file="bg/bg2.mp4" overlay="rgba(0,0,0,0.68)" />
      <AbsoluteFill style={{ flexDirection: 'column', justifyContent: 'center', padding: '50px 44px', gap: 18 }}>
        <div style={{ fontSize: 56, fontWeight: 900, color: '#fff', fontFamily: FONT, marginBottom: 4 }}>为什么选出海 Web？</div>
        {points.map((p, i) => {
          const o = interpolate(frame, [15 + i * 22, 38 + i * 22], [0, 1], { extrapolateRight: 'clamp' });
          const x = interpolate(frame, [15 + i * 22, 40 + i * 22], [-60, 0], { extrapolateRight: 'clamp' });
          return (
            <div key={i} style={{ opacity: o, transform: `translateX(${x}px)`, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 20, padding: '20px 26px', display: 'flex', alignItems: 'center', gap: 18 }}>
              <span style={{ fontSize: 48, minWidth: 56 }}>{p.icon}</span>
              <div>
                <div style={{ fontSize: 34, fontWeight: 800, color: '#f1f5f9', fontFamily: FONT }}>{p.label}</div>
                <div style={{ fontSize: 28, color: '#94a3b8', fontFamily: FONT, marginTop: 2 }}>{p.desc}</div>
              </div>
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Scene 3: 三大选品方法 (330-540帧, 7s)
const MethodScene = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const exit = interpolate(frame, [185, 210], [1, 0], { extrapolateRight: 'clamp' });
  const methods = [
    { num: '01', title: '刷 Toolify 榜单', desc: '月度 Top 20，每个产品写3句分析\n问：谁在用？怎么赚？我能做吗？' },
    { num: '02', title: '每天记 3 个需求', desc: 'Pieter Levels 方法论\n需求库积累 100+，根本做不完' },
    { num: '03', title: '抢新模型关键词', desc: '新 AI 发布 → 搜索空白期\nShipAny 模板快速上线抢占先机' },
  ];
  return (
    <AbsoluteFill style={{ opacity: enter * exit }}>
      <BgVideo file="bg/bg3.mp4" overlay="rgba(0,0,0,0.7)" />
      <AbsoluteFill style={{ flexDirection: 'column', justifyContent: 'center', padding: '50px 44px', gap: 22 }}>
        <div style={{ fontSize: 56, fontWeight: 900, color: '#fff', fontFamily: FONT, marginBottom: 4 }}>🎯 选品 3 个方法</div>
        {methods.map((m, i) => {
          const o = interpolate(frame, [18 + i * 35, 42 + i * 35], [0, 1], { extrapolateRight: 'clamp' });
          const y = interpolate(frame, [18 + i * 35, 42 + i * 35], [40, 0], { extrapolateRight: 'clamp' });
          return (
            <div key={i} style={{ opacity: o, transform: `translateY(${y}px)`, background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.35)', borderLeft: '5px solid #818cf8', borderRadius: 20, padding: '24px 28px', display: 'flex', gap: 20, alignItems: 'flex-start' }}>
              <div style={{ fontSize: 68, fontWeight: 900, background: 'linear-gradient(180deg, #818cf8, #c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontFamily: FONT, lineHeight: 1, minWidth: 76 }}>{m.num}</div>
              <div>
                <div style={{ fontSize: 38, fontWeight: 800, color: '#e2e8f0', fontFamily: FONT, marginBottom: 6 }}>{m.title}</div>
                <div style={{ fontSize: 28, color: '#94a3b8', fontFamily: FONT, lineHeight: 1.5, whiteSpace: 'pre-line' }}>{m.desc}</div>
              </div>
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Scene 4: 增长秘诀 (540-720帧, 6s)
const GrowthScene = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const exit = interpolate(frame, [155, 180], [1, 0], { extrapolateRight: 'clamp' });
  const stats = [
    { icon: '🚀', label: '冷启动目标', value: '先搞 300 个精准目标用户', color: '#34d399' },
    { icon: '📝', label: 'SEO 策略', value: '长尾词 → 主词，3-6个月见效', color: '#60a5fa' },
    { icon: '❌', label: '踩过的坑', value: '烧 Google Ads + 买低质外链', color: '#f87171' },
    { icon: '✅', label: '真正有效', value: '真实内容 → 自然引用 = 免费外链', color: '#fbbf24' },
  ];
  return (
    <AbsoluteFill style={{ opacity: enter * exit }}>
      <BgVideo file="bg/bg2.mp4" overlay="rgba(0,0,0,0.72)" />
      <AbsoluteFill style={{ flexDirection: 'column', justifyContent: 'center', padding: '50px 44px', gap: 18 }}>
        <div style={{ fontSize: 56, fontWeight: 900, color: '#fff', fontFamily: FONT, marginBottom: 4 }}>💡 增长秘诀</div>
        {stats.map((s, i) => {
          const o = interpolate(frame, [15 + i * 22, 38 + i * 22], [0, 1], { extrapolateRight: 'clamp' });
          const x = interpolate(frame, [15 + i * 22, 40 + i * 22], [50, 0], { extrapolateRight: 'clamp' });
          return (
            <div key={i} style={{ opacity: o, transform: `translateX(${x}px)`, background: 'rgba(255,255,255,0.06)', border: `1px solid ${s.color}40`, borderLeft: `5px solid ${s.color}`, borderRadius: 20, padding: '20px 26px' }}>
              <div style={{ fontSize: 28, color: '#64748b', fontFamily: FONT }}>{s.icon} {s.label}</div>
              <div style={{ fontSize: 34, fontWeight: 700, color: s.color, fontFamily: FONT, marginTop: 4 }}>{s.value}</div>
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Scene 5: 心法 + CTA (720-900帧, 6s)
const CtaScene = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const qScale = interpolate(frame, [20, 50], [0.88, 1], { extrapolateRight: 'clamp' });
  const ctaO = interpolate(frame, [65, 85], [0, 1], { extrapolateRight: 'clamp' });
  const pulse = 1 + 0.025 * Math.sin(frame * 0.18);
  return (
    <AbsoluteFill style={{ opacity: enter }}>
      <BgVideo file="bg/bg1.mp4" overlay="rgba(0,0,0,0.72)" />
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', flexDirection: 'column', padding: '60px 44px', gap: 36 }}>
        <div style={{ transform: `scale(${qScale})`, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 28, padding: '40px 44px', textAlign: 'center', width: '100%' }}>
          <div style={{ fontSize: 32, color: '#64748b', fontFamily: FONT, marginBottom: 20, letterSpacing: 2 }}>核心心法</div>
          <div style={{ fontSize: 46, fontWeight: 800, color: '#fff', fontFamily: FONT, lineHeight: 1.55 }}>停止空想，开始行动</div>
          <div style={{ fontSize: 40, fontWeight: 700, fontFamily: FONT, marginTop: 10, background: 'linear-gradient(90deg, #f59e0b, #ef4444)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>不停折腾 · 试错 · 总结</div>
          <div style={{ fontSize: 30, color: '#64748b', fontFamily: FONT, marginTop: 16 }}>好运会砸中准备好的人</div>
        </div>
        <div style={{ opacity: ctaO, transform: `scale(${pulse})`, background: 'linear-gradient(90deg, #f59e0b, #ef4444)', borderRadius: 100, padding: '28px 64px', fontSize: 44, fontWeight: 700, color: '#ffffff', fontFamily: FONT }}>charliiai.com</div>
        <div style={{ opacity: ctaO, fontSize: 28, color: '#64748b', fontFamily: FONT, textAlign: 'center' }}>完整方法论 · 免费阅读</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const BlogVideo = () => {
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {/* 背景音乐 */}
      <Audio src={staticFile('bgm.mp3')} volume={0.25} />

      <Sequence from={0} durationInFrames={150}>
        <HookScene />
      </Sequence>
      <Sequence from={150} durationInFrames={180}>
        <WhyScene />
      </Sequence>
      <Sequence from={330} durationInFrames={210}>
        <MethodScene />
      </Sequence>
      <Sequence from={540} durationInFrames={180}>
        <GrowthScene />
      </Sequence>
      <Sequence from={720} durationInFrames={180}>
        <CtaScene />
      </Sequence>
    </AbsoluteFill>
  );
};
