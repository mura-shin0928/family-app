"use client";

import { type MouseEvent, type PointerEvent, useRef } from "react";

function isTextInput(element: Element | null): element is HTMLElement {
  return (
    element instanceof HTMLElement &&
    (element.matches("input, textarea") || element.isContentEditable)
  );
}

/**
 * この箱の外（入力バー）で文字を入力中に、箱の中をタップしたらキーボードを
 * 閉じる。そのタップは「閉じるだけ」にして、行の完了や編集シートは開かない。
 * スクロールのためのドラッグでは click が起きないので、キーボードは開いたまま
 * スクロールできる（LINE などのチャットアプリと同じ動き）。
 *
 * pointerdown の時点で入力中だったかを覚えておく。行のチェックボックスなどは
 * 押した瞬間にフォーカスを奪うことがあり、click の時点では判定できないため。
 */
export function useDismissKeyboardOnTap() {
  const dismissing = useRef(false);

  return {
    onPointerDownCapture(event: PointerEvent<HTMLElement>) {
      const active = document.activeElement;
      dismissing.current =
        isTextInput(active) && !event.currentTarget.contains(active);
    },
    onClickCapture(event: MouseEvent<HTMLElement>) {
      if (!dismissing.current) return;
      dismissing.current = false;
      event.preventDefault();
      event.stopPropagation();
      const active = document.activeElement;
      if (isTextInput(active)) active.blur();
    },
  };
}
