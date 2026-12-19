"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error || !data.user) {
        setMessage("Não foi possível entrar. Confira seu e-mail e sua senha.");
        return;
      }

      const { data: access, error: accessError } = await supabase
        .from("admin_users")
        .select("role")
        .eq("user_id", data.user.id)
        .maybeSingle();

      if (accessError || !access || !["admin", "editor"].includes(access.role)) {
        await supabase.auth.signOut();
        setMessage("Este usuário não tem permissão para acessar a área administrativa.");
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setMessage("Não foi possível conectar ao sistema. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, background: "#f2f6fb" }}>
      <section style={{ width: "100%", maxWidth: 440, background: "#fff", borderRadius: 20, padding: 32, boxShadow: "0 18px 55px rgba(10,36,86,.12)" }}>
        <Link href="/" style={{ color: "#0b6fc0", textDecoration: "none", fontWeight: 700 }}>← Voltar ao portal</Link>
        <div style={{ marginTop: 28, marginBottom: 24 }}>
          <span style={{ display: "inline-grid", placeItems: "center", width: 52, height: 52, borderRadius: 14, background: "#0a2456", color: "#fff", fontWeight: 800 }}>EP</span>
          <p style={{ color: "#0b6fc0", fontSize: 12, fontWeight: 800, letterSpacing: 1.5, margin: "20px 0 8px" }}>SECRETARIA DE ESPORTES · PAUDALHO</p>
          <h1 style={{ color: "#0a2456", fontSize: 30, margin: 0 }}>Área administrativa</h1>
          <p style={{ color: "#52627a", lineHeight: 1.6 }}>Entre com seu e-mail e sua senha autorizados pela Secretaria.</p>
        </div>
        <form onSubmit={handleSubmit} style={{ display: "grid", gap: 14 }}>
          <label style={{ color: "#24344d", fontWeight: 700, fontSize: 14 }}>E-mail
            <input type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} style={{ display: "block", width: "100%", boxSizing: "border-box", marginTop: 7, padding: 13, border: "1px solid #cbd5e1", borderRadius: 10, fontSize: 16 }} />
          </label>
          <label style={{ color: "#24344d", fontWeight: 700, fontSize: 14 }}>Senha
            <input type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} style={{ display: "block", width: "100%", boxSizing: "border-box", marginTop: 7, padding: 13, border: "1px solid #cbd5e1", borderRadius: 10, fontSize: 16 }} />
          </label>
          <div style={{ textAlign: "right", marginTop: -4 }}>
            <Link href="/esqueci-senha" style={{ color: "#0b6fc0", fontSize: 14, fontWeight: 700, textDecoration: "none" }}>Esqueci minha senha</Link>
          </div>
          {message ? <p role="alert" style={{ color: "#b42318", background: "#fff1f0", padding: 12, borderRadius: 8, margin: 0 }}>{message}</p> : null}
          <button type="submit" disabled={loading} style={{ border: 0, borderRadius: 10, padding: 14, marginTop: 6, background: "#d81e26", color: "#fff", fontWeight: 800, fontSize: 16, cursor: loading ? "wait" : "pointer" }}>
            {loading ? "Verificando..." : "Entrar"}
          </button>
        </form>
        <p style={{ color: "#718096", fontSize: 12, lineHeight: 1.5, marginTop: 22 }}>Acesso exclusivo para administradores e editores cadastrados.</p>
      </section>
    </main>
  );
}
