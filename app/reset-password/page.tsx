"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("Validando sua autorização...");
  const [sessionReady, setSessionReady] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;

    async function validateRecoverySession() {
      try {
        const supabase = createClient();
        const { data, error } = await supabase.auth.getUser();

        if (error) throw error;
        if (!data.user) {
          throw new Error("Não foi possível confirmar a autorização. Solicite um novo link de recuperação.");
        }

        if (!active) return;
        setSessionReady(true);
        setMessage("");
      } catch {
        if (!active) return;
        setMessage("O link de recuperação é inválido ou expirou. Solicite um novo link para continuar.");
      }
    }

    validateRecoverySession();
    return () => { active = false; };
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    if (password.length < 8) {
      setMessage("A nova senha precisa ter pelo menos 8 caracteres.");
      return;
    }
    if (password !== confirm) {
      setMessage("As senhas não conferem.");
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({ password });

      if (error) {
        setMessage(`Não foi possível atualizar a senha: ${error.message}`);
        return;
      }

      setMessage("Senha atualizada com sucesso. Agora você pode entrar na área administrativa.");
      setSessionReady(false);
    } catch {
      setMessage("Não foi possível atualizar a senha. Solicite um novo link de recuperação.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, background: "#f2f6fb" }}>
      <section style={{ width: "100%", maxWidth: 440, background: "#fff", borderRadius: 20, padding: 32, boxShadow: "0 18px 55px rgba(10,36,86,.12)" }}>
        <Link href="/login" style={{ color: "#0b6fc0", textDecoration: "none", fontWeight: 700 }}>← Voltar ao login</Link>
        <h1 style={{ color: "#0a2456", fontSize: 28, marginTop: 28 }}>Criar nova senha</h1>
        <p style={{ color: "#52627a", lineHeight: 1.6 }}>Digite sua nova senha para acessar a área administrativa.</p>
        {sessionReady ? (
          <form onSubmit={handleSubmit} style={{ display: "grid", gap: 14 }}>
            <label style={{ color: "#24344d", fontWeight: 700, fontSize: 14 }}>Nova senha
              <input type="password" autoComplete="new-password" minLength={8} required value={password} onChange={e => setPassword(e.target.value)} style={{ display: "block", width: "100%", boxSizing: "border-box", marginTop: 7, padding: 13, border: "1px solid #cbd5e1", borderRadius: 10, fontSize: 16 }} />
            </label>
            <label style={{ color: "#24344d", fontWeight: 700, fontSize: 14 }}>Confirme a nova senha
              <input type="password" autoComplete="new-password" minLength={8} required value={confirm} onChange={e => setConfirm(e.target.value)} style={{ display: "block", width: "100%", boxSizing: "border-box", marginTop: 7, padding: 13, border: "1px solid #cbd5e1", borderRadius: 10, fontSize: 16 }} />
            </label>
            {message ? <p role="status" style={{ color: "#24344d", background: "#eef5fb", padding: 12, borderRadius: 8 }}>{message}</p> : null}
            <button type="submit" disabled={loading} style={{ border: 0, borderRadius: 10, padding: 14, marginTop: 6, background: "#d81e26", color: "#fff", fontWeight: 800, fontSize: 16 }}>{loading ? "Salvando..." : "Salvar nova senha"}</button>
          </form>
        ) : (
          <p role="status" style={{ color: "#24344d", background: "#eef5fb", padding: 12, borderRadius: 8, overflowWrap: "anywhere" }}>{message}</p>
        )}
        {!sessionReady && message.includes("Senha atualizada com sucesso") ? (
          <Link href="/login" style={{ display: "inline-block", marginTop: 12, color: "#0b6fc0", fontWeight: 700 }}>Ir para o login</Link>
        ) : null}
        {!sessionReady && !message.includes("Senha atualizada com sucesso") && !message.includes("Validando") ? (
          <p style={{ marginTop: 16 }}><Link href="/esqueci-senha" style={{ color: "#0b6fc0", fontWeight: 700 }}>Solicitar novo link de recuperação</Link></p>
        ) : null}
      </section>
    </main>
  );
}
