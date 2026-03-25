import { Composition } from 'remotion';
import { OpenClawVideo } from './OpenClawVideo';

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
    </>
  );
};
