"use client";

import { useEffect, useState } from "react";

/** これより小さい差はアドレスバーの伸縮などとみなし、キーボードとは扱わない。 */
const KEYBOARD_THRESHOLD_PX = 120;

export type KeyboardViewport = {
  /** レイアウトビューポートの上端から、見えている範囲の上端までの距離（px）。 */
  top: number;
  /** 見えている範囲（キーボードの上）の高さ（px）。 */
  height: number;
};

/**
 * ソフトウェアキーボード表示中の、見えている範囲（visual viewport）。
 * キーボードが出ていなければ null。
 *
 * iOS Safari はキーボードを出してもレイアウトビューポートを縮めず、visual
 * viewport だけを小さくし、入力欄が見えるようにページをずらす。画面をこの
 * 範囲に合わせて組み直せば、入力欄をキーボードの真上に置ける。
 */
export function keyboardViewport({
  layoutHeight,
  offsetTop,
  height,
}: {
  layoutHeight: number;
  offsetTop: number;
  height: number;
}): KeyboardViewport | null {
  if (layoutHeight - height < KEYBOARD_THRESHOLD_PX) return null;
  return { top: offsetTop, height };
}

/**
 * {@link keyboardViewport} を追いかける。visualViewport が無い環境では常に null。
 *
 * resize/scroll を聞くが、画面側をドキュメント自体がスクロールしない作りに
 * しておけば、値が変わるのはキーボードの開閉時だけになる（スクロール中に
 * 追いかけ続けると、通知の遅れで要素がかくついて見える）。
 */
export function useKeyboardViewport(): KeyboardViewport | null {
  const [viewport, setViewport] = useState<KeyboardViewport | null>(null);

  useEffect(() => {
    const visual = window.visualViewport;
    if (!visual) return;

    function update() {
      if (!visual) return;
      const next = keyboardViewport({
        layoutHeight: document.documentElement.clientHeight,
        offsetTop: visual.offsetTop,
        height: visual.height,
      });
      setViewport((current) =>
        current?.top === next?.top && current?.height === next?.height
          ? current
          : next,
      );
    }

    update();
    visual.addEventListener("resize", update);
    visual.addEventListener("scroll", update);
    return () => {
      visual.removeEventListener("resize", update);
      visual.removeEventListener("scroll", update);
    };
  }, []);

  return viewport;
}
