import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AccountMenu } from "./AccountMenu";

type Props = {
  title: string;
  displayName: string;
  isAppAdmin: boolean;
  /**
   * 画面がドキュメントではなく内側の箱でスクロールする場合（タスク画面）は
   * true。固定配置と、その下に高さを確保するための空の Toolbar をやめ、
   * 普通の並びの先頭に置く。
   */
  inFlow?: boolean;
};

// isAppAdminは呼び出し元のページで他の初期データ取得と並行して解決させる
// （このコンポーネント内でawaitすると、そのページの他のクエリと直列になってしまうため）。
export function AppHeader({
  title,
  displayName,
  isAppAdmin,
  inFlow = false,
}: Props) {
  async function signOut() {
    "use server";
    const supabase = await createClient();
    await supabase.auth.signOut();
    redirect("/login");
  }

  return (
    <>
      <AppBar
        position={inFlow ? "static" : "fixed"}
        color="default"
        elevation={1}
      >
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Typography variant="h6" component="h1">
            {title}
          </Typography>
          <AccountMenu
            displayName={displayName}
            isAppAdmin={isAppAdmin}
            signOut={signOut}
          />
        </Toolbar>
      </AppBar>
      {!inFlow && <Toolbar />}
    </>
  );
}
