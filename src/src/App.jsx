import { useState } from 'react';
import { supabase } from './supabase';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState('');

  async function login() {
    setStatus('Входим...');
    const { data, error } = await supabase.auth.signInWithPassword({
      email, password
    });
    if (error) return setStatus(error.message);
    setUser(data.user);
    setStatus('Добро пожаловать в Mars!');
  }

  async function register() {
    setStatus('Регистрация...');
    const { error } = await supabase.auth.signUp({ email, password });
    setStatus(error ? error.message : 'Проверь почту для подтверждения!');
  }

  async function logout() {
    await supabase.auth.signOut();
    setUser(null);
    setStatus('Ты вышел из аккаунта');
  }

  return (
    <main className="app">
      <header className="header">
        <h1>MARS</h1>
        <span>Твой мир общения</span>
      </header>

      {!user ? (
        <section className="panel">
          <h2>Вход в Mars</h2>
          <input placeholder="Электронная почта" value={email}
            onChange={e => setEmail(e.target.value)} />
          <input type="password" placeholder="Пароль" value={password}
            onChange={e => setPassword(e.target.value)} />
          <button onClick={login}>Войти</button>
          <button className="secondary" onClick={register}>Создать аккаунт</button>
        </section>
      ) : (
        <section className="panel">
          <h2>Добро пожаловать!</h2>
          <p>{user.email}</p>
          <p>Твой аккаунт Mars активен.</p>
          <button onClick={logout}>Выйти</button>
        </section>
      )}

      <p className="status">{status}</p>
      <footer>Mars Messenger · 1.0</footer>
    </main>
  );
}
