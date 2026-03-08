import { Composition, registerRoot } from 'remotion';
import MathVideo from './MathVideo';

// 总时长 = 语音时长秒 * 30帧/秒
// 这里不要直接把计算结果放上去，而是要把计算过程写出来，这样更清晰，也方便以后修改
const TOTAL_DURATION = 12 * 30 + 10 * 30 +  8 * 30 + 10 * 30 + 12 * 30 + 10 * 30 + 8 * 30 + 10 * 30;

registerRoot(() => (
  <Composition
    id="MathVideo"
    component={MathVideo}
    durationInFrames={TOTAL_DURATION}
    fps={30}
    width={1920}
    height={1080}
  />
));
