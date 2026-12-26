import { roles } from '../data/demoData'

export default function Login({ onLogin }) {
  return <main className="login-wrap"><section className="login">
    <a className="brand" href="#" aria-label="ITNC home"><span className="brand-mark">I</span><span>ITNC <small>MEMBER PORTAL</small></span></a>
    <p className="eyebrow">TALABAT · TALEBAAT · KHIDMAT GUZARS</p><h1>Welcome back.</h1>
    <p className="sub">Sign in to continue to your member workspace.</p>
    <label htmlFor="login-id">ITS ID or username</label><input id="login-id" autoComplete="username" placeholder="Enter your ID" />
    <label htmlFor="password">Password</label><input id="password" type="password" autoComplete="current-password" placeholder="Enter your password" />
    <button className="primary wide" onClick={() => onLogin('Mudaresat')}>Log in</button>
    <details className="demo"><summary>Preview the interface</summary><p>Demo only · Choose a role to explore its workspace.</p><div className="role-picks">{roles.map(role => <button key={role} onClick={() => onLogin(role)}>{role}</button>)}</div></details>
    <p className="login-foot">Internal ITNC members only. Candidates do not sign in here.</p>
  </section><div className="login-note"><span className="note-line"/><p>One place to manage<br/>every step of the journey.</p><small>Secure member access · ITNC</small></div></main>
}
