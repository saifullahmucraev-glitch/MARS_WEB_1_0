import { useState } from 'react';
import { supabase } from './supabase';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  async function login() {
    setStatus('Входим...');
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    if (error) return setStatus(error.message);
    setUser(data.user);
    setStatus('Добро пожаловать в Mars!');
  }

  async function register() {
    setStatus('Создаём аккаунт...');
    const { error } = await supabase.auth.signUp({ email, password });
    setStatus(error ? error.message : 'Проверь почту для подтверждения регистрации!');
  }

  async function sendMessage() {
    if (!message.trim() || !user) return;
    setStatus('Отправляем...');
    const { error } = await supabase.from('mars_messages').insert({
      sender_id: user.id,
      content: message.trim()
    });
    setStatus(error ? error.message : 'Сообщение отправлено!');
    if (!error) setMessage('');
  }

  return (
    <main className="app">
      <header className="header">
        <h1>MARS</h1>
        <span>Твой мир общения</span>
      </header>

      {!user ? (
        <section className="panel">
          <h2>Добро пожаловать!</h2>
          <input placeholder="Электронная почта" value={email}
            onChange={e => setEmail(e.target.value)} />
          <input placeholder="Пароль" type="password" value={password}
            onChange={e => setPassword(e.target.value)} />
          <button onClick={login}>Войти</button>
          <button className="secondary" onClick={register}>Регистрация</button>
        </section>
      ) : (
        <section className="panel">
          <h2>Привет, {user.email}</h2>
          <p>Ты вошёл в Mars!</p>
          <input placeholder="Напиши сообщение..." value={message}
            onChange={e => setMessage(e.target.value)} />
          <button onClick={sendMessage}>Отправить</button>
          <button className="secondary" onClick={() => {
            supabase.auth.signOut();
            setUser(null);
          }}>Выйти</button>
        </section>
      )}
      <p className="status">{status}</p>
      <footer>Mars Messenger · 1.0</footer>
    </main>
  );
}
