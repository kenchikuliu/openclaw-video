import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
  Img,
  staticFile,
} from 'remotion';

const FONT_FAMILY = '-apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';

// Scene 1: 标题 (0-150帧, 5秒)
const TitleScene = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const titleY = interpolate(frame, [0, 25], [60, 0], { extrapolateRight: 'clamp' });

  const line2Opacity = interpolate(frame, [25, 45], [0, 1], { extrapolateRight: 'clamp' });
  const line2Y = interpolate(frame, [25, 50], [40, 0], { extrapolateRight: 'clamp' });

  const tagOpacity = interpolate(frame, [55, 75], [0, 1], { extrapolateRight: 'clamp' });

  const exitOpacity = interpolate(frame, [130, 150], [1, 0], { extrapolateRight: 'clamp' });

  const iconOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const iconY = interpolate(frame, [0, 25], [40, 0], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(160deg, #0a0a1a 0%, #0d1b3e 50%, #0a0a1a 100%)',
        opacity: exitOpacity,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        padding: '80px 60px',
      }}
    >
      {/* 背景光效 */}
      <div style={{
        position: 'absolute',
        width: 500,
        height: 500,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)',
        top: '20%',
        left: '50%',
        transform: 'translateX(-50%)',
      }} />

      {/* Dr. Charlii 头像 */}
      <div style={{
        opacity: iconOpacity,
        transform: `translateY(${iconY}px)`,
        marginBottom: 40,
        position: 'relative',
      }}>
        <div style={{
          width: 160,
          height: 160,
          borderRadius: '50%',
          border: '3px solid rgba(129,140,248,0.8)',
          boxShadow: '0 0 40px rgba(99,102,241,0.4)',
          overflow: 'hidden',
        }}>
          <Img
            src={staticFile('icon.jpg')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
      </div>

      <div style={{
        opacity: titleOpacity,
        transform: `translateY(${titleY}px)`,
        fontSize: 96,
        fontWeight: 900,
        color: '#ffffff',
        fontFamily: FONT_FAMILY,
        textAlign: 'center',
        lineHeight: 1.1,
        letterSpacing: '-2px',
      }}>
        你睡觉时
      </div>

      <div style={{
        opacity: line2Opacity,
        transform: `translateY(${line2Y}px)`,
        fontSize: 96,
        fontWeight: 900,
        fontFamily: FONT_FAMILY,
        textAlign: 'center',
        lineHeight: 1.1,
        letterSpacing: '-2px',
        background: 'linear-gradient(90deg, #818cf8, #c084fc)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        marginTop: 8,
      }}>
        AI 在帮你
        <br />写代码
      </div>

      <div style={{
        opacity: tagOpacity,
        marginTop: 48,
        background: 'rgba(99,102,241,0.2)',
        border: '1px solid rgba(99,102,241,0.5)',
        borderRadius: 100,
        padding: '12px 32px',
        fontSize: 32,
        color: '#a5b4fc',
        fontFamily: FONT_FAMILY,
        letterSpacing: '2px',
      }}>
        OpenClaw 真实案例
      </div>
    </AbsoluteFill>
  );
};

// Scene 2: 数据卡 (150-390帧, 8秒)
const StatsScene = () => {
  const frame = useCurrentFrame();

  const containerOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const exitOpacity = interpolate(frame, [215, 240], [1, 0], { extrapolateRight: 'clamp' });

  const stats = [
    { number: '40+', label: '验证真实案例', delay: 10 },
    { number: '109', label: '数据源整合', delay: 30 },
    { number: '7×24', label: '无人值守运行', delay: 50 },
  ];

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(160deg, #0a0a1a 0%, #0d1b3e 50%, #0a0a1a 100%)',
        opacity: containerOpacity * exitOpacity,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        padding: '80px 60px',
        gap: 40,
      }}
    >
      <div style={{
        fontSize: 48,
        color: '#94a3b8',
        fontFamily: FONT_FAMILY,
        textAlign: 'center',
      }}>
        Reddit 社区验证
      </div>

      {stats.map((stat, i) => {
        const cardOpacity = interpolate(frame, [stat.delay, stat.delay + 20], [0, 1], { extrapolateRight: 'clamp' });
        const cardY = interpolate(frame, [stat.delay, stat.delay + 25], [30, 0], { extrapolateRight: 'clamp' });
        return (
          <div
            key={i}
            style={{
              opacity: cardOpacity,
              transform: `translateY(${cardY}px)`,
              background: 'rgba(99,102,241,0.1)',
              border: '1px solid rgba(99,102,241,0.3)',
              borderRadius: 24,
              padding: '40px 60px',
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{
              fontSize: 96,
              fontWeight: 900,
              fontFamily: FONT_FAMILY,
              background: 'linear-gradient(90deg, #818cf8, #c084fc)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              {stat.number}
            </div>
            <div style={{
              fontSize: 40,
              color: '#cbd5e1',
              fontFamily: FONT_FAMILY,
              textAlign: 'right',
            }}>
              {stat.label}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// Scene 3: 案例展示 (390-990帧, 20秒)
const CasesScene = () => {
  const frame = useCurrentFrame();

  const cases = [
    {
      icon: '🤖',
      title: '社媒自动化',
      desc: 'Agent 自动追踪 Reddit/YouTube\n只推送值得你看的内容',
      delay: 0,
    },
    {
      icon: '🎮',
      title: '睡觉写代码',
      desc: '给出游戏需求，睡一觉醒来\nGit 仓库已有可运行代码',
      delay: 150,
    },
    {
      icon: '📰',
      title: '私人 AI 早报',
      desc: '整合 109 个源，每天 7 点\n送上质量评分的技术简报',
      delay: 300,
    },
  ];

  const exitOpacity = interpolate(frame, [555, 600], [1, 0], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(160deg, #0a0a1a 0%, #0d1b3e 50%, #0a0a1a 100%)',
        opacity: exitOpacity,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        padding: '60px 50px',
        gap: 32,
      }}
    >
      <div style={{
        fontSize: 44,
        color: '#94a3b8',
        fontFamily: FONT_FAMILY,
        marginBottom: 8,
      }}>
        🔥 最热使用场景
      </div>

      {cases.map((c, i) => {
        const visible = frame >= c.delay;
        const cardOpacity = interpolate(frame, [c.delay, c.delay + 25], [0, 1], { extrapolateRight: 'clamp' });
        const cardX = interpolate(frame, [c.delay, c.delay + 30], [-60, 0], { extrapolateRight: 'clamp' });

        return (
          <div
            key={i}
            style={{
              opacity: cardOpacity,
              transform: `translateX(${cardX}px)`,
              background: 'rgba(15,23,42,0.8)',
              border: '1px solid rgba(99,102,241,0.4)',
              borderRadius: 28,
              padding: '44px 48px',
              width: '100%',
              borderLeft: '4px solid #818cf8',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 16 }}>
              <span style={{ fontSize: 56 }}>{c.icon}</span>
              <div style={{
                fontSize: 48,
                fontWeight: 700,
                color: '#e2e8f0',
                fontFamily: FONT_FAMILY,
              }}>
                {c.title}
              </div>
            </div>
            <div style={{
              fontSize: 34,
              color: '#94a3b8',
              fontFamily: FONT_FAMILY,
              lineHeight: 1.6,
              whiteSpace: 'pre-line',
            }}>
              {c.desc}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// Scene 4: CTA (990-1350帧, 12秒)
const CTAScene = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const scale = interpolate(frame, [0, 30], [0.9, 1], { extrapolateRight: 'clamp' });

  const pulseScale = 1 + 0.02 * Math.sin(frame * 0.15);

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(160deg, #0a0a1a 0%, #1e1b4b 50%, #0a0a1a 100%)',
        opacity,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        padding: '80px 60px',
        gap: 48,
      }}
    >
      <div style={{
        fontSize: 80,
        fontWeight: 900,
        color: '#ffffff',
        fontFamily: FONT_FAMILY,
        textAlign: 'center',
        lineHeight: 1.2,
        transform: `scale(${scale})`,
      }}>
        AI 正在改变
        <br />
        <span style={{
          background: 'linear-gradient(90deg, #818cf8, #c084fc)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>
          工作方式
        </span>
      </div>

      <div style={{
        fontSize: 40,
        color: '#94a3b8',
        fontFamily: FONT_FAMILY,
        textAlign: 'center',
        lineHeight: 1.7,
      }}>
        40+ 个真实案例，完整配置指南
        <br />
        在博客免费阅读
      </div>

      <div style={{
        transform: `scale(${pulseScale})`,
        background: 'linear-gradient(90deg, #6366f1, #a855f7)',
        borderRadius: 100,
        padding: '28px 64px',
        fontSize: 44,
        fontWeight: 700,
        color: '#ffffff',
        fontFamily: FONT_FAMILY,
        letterSpacing: '1px',
      }}>
        charliiai.com
      </div>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 20,
        fontSize: 32,
        color: '#64748b',
        fontFamily: FONT_FAMILY,
      }}>
        <div style={{
          width: 56,
          height: 56,
          borderRadius: '50%',
          border: '2px solid rgba(129,140,248,0.5)',
          overflow: 'hidden',
          flexShrink: 0,
        }}>
          <Img
            src={staticFile('icon.jpg')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        Dr. Charlii in AI
      </div>
    </AbsoluteFill>
  );
};

export const OpenClawVideo = () => {
  return (
    <AbsoluteFill style={{ background: '#0a0a1a' }}>
      <Sequence from={0} durationInFrames={150}>
        <TitleScene />
      </Sequence>
      <Sequence from={150} durationInFrames={240}>
        <StatsScene />
      </Sequence>
      <Sequence from={390} durationInFrames={600}>
        <CasesScene />
      </Sequence>
      <Sequence from={990} durationInFrames={360}>
        <CTAScene />
      </Sequence>
    </AbsoluteFill>
  );
};
