/** 휠 이벤트 하나의 시각(ms)과 세로 이동량의 크기 */
export interface WheelSample {
  at: number;
  magnitude: number;
}

/**
 * 휠 입력이 이 시간(ms) 넘게 끊겼다 다시 오면 새 동작으로 본다.
 * 트랙패드 관성은 16ms 안팎으로 이어지고, 마우스 휠 한 칸씩은 보통 이보다 띄엄띄엄 온다
 */
export const WHEEL_GESTURE_GAP = 160;

/** 직전보다 이만큼 커지면(배수와 차이 둘 다) 관성이 아니라 손가락으로 새로 민 것으로 본다 */
const RISE_RATIO = 1.5;
const MIN_RISE = 4;

/**
 * 지금 휠이 앞 동작과 이어진 것인지, 새 동작인지.
 * - 입력이 끊겼다 오면 새 동작
 * - 트랙패드 관성은 점점 작아지므로, 끊김 없이 와도 이동량이 다시 커지면 새로 민 것이다
 *   (관성이 끝나기 전에 손가락으로 또 밀면 끊김이 생기지 않는다)
 */
export function isNewWheelGesture(
  previous: WheelSample | undefined,
  next: WheelSample,
): boolean {
  if (!previous) return true;
  if (next.at - previous.at > WHEEL_GESTURE_GAP) return true;
  return (
    next.magnitude >= previous.magnitude * RISE_RATIO &&
    next.magnitude - previous.magnitude >= MIN_RISE
  );
}
