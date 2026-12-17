import { describe, expect, it } from "vitest";
import { keyboardViewport } from "@/features/tasks/components/useKeyboardViewport";

describe("keyboardViewport", () => {
  it("キーボードが出ていない（visual viewport がレイアウトとほぼ同じ）なら null", () => {
    expect(
      keyboardViewport({ layoutHeight: 800, offsetTop: 0, height: 800 }),
    ).toBeNull();
  });

  it("アドレスバー程度の小さな差はキーボードとみなさない", () => {
    expect(
      keyboardViewport({ layoutHeight: 800, offsetTop: 0, height: 740 }),
    ).toBeNull();
  });

  it("キーボード表示中は、見えている範囲の上端と高さを返す", () => {
    expect(
      keyboardViewport({ layoutHeight: 800, offsetTop: 0, height: 450 }),
    ).toEqual({ top: 0, height: 450 });
  });

  it("iOS がページをずらして入力欄を見せているときは、そのずれを上端に含める", () => {
    expect(
      keyboardViewport({ layoutHeight: 800, offsetTop: 350, height: 450 }),
    ).toEqual({ top: 350, height: 450 });
  });
});
