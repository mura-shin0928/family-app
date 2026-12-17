"use client";

import Box from "@mui/material/Box";
import type { ReactNode } from "react";
import { BOTTOM_NAV_HEIGHT } from "@/lib/layout";
import { useKeyboardViewport } from "./useKeyboardViewport";

/**
 * 画面の見えている範囲に、ぴったり重ねる外枠。中身（ヘッダー・リスト・入力
 * バー）は縦に並べ、スクロールはリストの箱の中だけで起こす。
 *
 * ドキュメント自体をスクロールさせると、iOS ではキーボード表示中に見えている
 * 範囲そのものが動き、下に固定した入力バーがページと一緒に流れて見える。
 * 外枠を固定し、キーボードが出たら見えている範囲（キーボードの上）に縮める
 * ことで、入力バーはキーボードの真上に留まり、リストだけがスクロールする。
 */
export function KeyboardAwareShell({ children }: { children: ReactNode }) {
  const keyboard = useKeyboardViewport();

  return (
    <Box
      component="main"
      sx={{
        position: "fixed",
        insetInline: 0,
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.default",
        ...(keyboard
          ? {
              top: `${keyboard.top}px`,
              height: `${keyboard.height}px`,
              // キーボード表示中は下部ナビがこの枠と重なることがあるので、
              // 入力バーが隠れないよう上に出す。
              zIndex: (theme) => theme.zIndex.appBar + 1,
            }
          : {
              top: 0,
              // 下部ナビの分を空ける（ナビの上に被せるとタップを奪うため、
              // 余白ではなく枠の大きさで避ける）。
              bottom: BOTTOM_NAV_HEIGHT,
            }),
      }}
    >
      {children}
    </Box>
  );
}
