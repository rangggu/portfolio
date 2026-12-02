import { describe, expect, it } from 'vitest';

import { isNewWheelGesture, WHEEL_GESTURE_GAP } from './wheelGesture';

describe('isNewWheelGesture', () => {
  it('앞 입력이 없으면 새 동작이다', () => {
    expect(isNewWheelGesture(undefined, { at: 0, magnitude: 10 })).toBe(true);
  });

  it('입력이 끊겼다 오면 새 동작이다', () => {
    expect(
      isNewWheelGesture(
        { at: 0, magnitude: 1 },
        { at: WHEEL_GESTURE_GAP + 1, magnitude: 1 },
      ),
    ).toBe(true);
  });

  it('점점 작아지는 관성은 이어진 동작이다', () => {
    const deltas = [48, 44, 39, 33, 27, 20, 14, 9, 5, 3, 2, 1, 1];
    for (let index = 1; index < deltas.length; index += 1) {
      expect(
        isNewWheelGesture(
          { at: (index - 1) * 16, magnitude: deltas[index - 1] ?? 0 },
          { at: index * 16, magnitude: deltas[index] ?? 0 },
        ),
      ).toBe(false);
    }
  });

  it('관성 중 살짝 흔들리는 정도는 이어진 동작이다', () => {
    expect(
      isNewWheelGesture({ at: 0, magnitude: 2 }, { at: 16, magnitude: 4 }),
    ).toBe(false);
    expect(
      isNewWheelGesture({ at: 0, magnitude: 20 }, { at: 16, magnitude: 26 }),
    ).toBe(false);
  });

  it('끊김 없이 와도 이동량이 다시 커지면 새로 민 것이다', () => {
    expect(
      isNewWheelGesture({ at: 0, magnitude: 3 }, { at: 16, magnitude: 9 }),
    ).toBe(true);
    expect(
      isNewWheelGesture({ at: 0, magnitude: 12 }, { at: 16, magnitude: 30 }),
    ).toBe(true);
  });
});
