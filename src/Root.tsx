import { Composition } from 'remotion';
import { OpenClawVideo } from './OpenClawVideo';
import { BlogVideo } from './BlogVideo';

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="OpenClawVideo"
        component={OpenClawVideo}
        durationInFrames={1350}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{}}
      />
      <Composition
        id="BlogVideo"
        component={BlogVideo}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{}}
      />
    </>
  );
};
