import { AppShell } from "../components/app-shell";
import { getChatGPTUser } from "./chatgpt-auth";

export const dynamic = "force-dynamic";

export default async function Home() {
  const user = await getChatGPTUser();
  return <AppShell user={user ? { displayName: user.displayName, email: user.email } : null} />;
}
