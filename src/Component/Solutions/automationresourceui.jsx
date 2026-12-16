import { Link } from "react-router-dom";
export function ResourceBack() {
  return <Link className="amr-back" to="/automatemarketing">← Back to Automate Your Marketing</Link>;
}
export function ResourceFooter() {
  return <footer className="amr-footer"><div className="amr-wrap"><strong>Alchemize Technologies</strong><p>Copyright © 2026 Alchemize Technologies.</p><p>Legal Center · Privacy Policy · Security · Website Accessibility · Manage Cookies</p><Link to="/automatemarketing">Marketing automation resources</Link></div></footer>;
}
