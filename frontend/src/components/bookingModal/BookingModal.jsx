import { useCallback, useEffect, useRef, useState } from "react";
import { sendContactEmail, initEmailJS } from "../../services/emailService";
import styles from "./BookingModal.module.css";

const AUTO_OPEN_AFTER_MS = 15000; // first pop-up 15 s after the page opens
const OPEN_EVENT = "fm:open-booking";
const KEY = "fmBooked";

const store = (k, v) => {
  try {
    if (v === undefined) return localStorage.getItem(k);
    localStorage.setItem(k, v);
  } catch { /* storage unavailable */ }
  return null;
};

/** Free-consultation form. Opens once automatically, and on the "fm:open-booking" window event. */
const BookingModal = () => {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [bad, setBad] = useState("");
  const dlg = useRef(null);
  const last = useRef(null);
  const booked = useRef(store(KEY) === "1");

  const close = useCallback(() => {
    setOpen(false);
    document.documentElement.style.overflow = "";
    last.current?.focus?.({ preventScroll: true });
  }, []);

  const show = useCallback(() => {
    last.current = document.activeElement;
    setOpen(true);
  }, []);

  useEffect(() => {
    initEmailJS();
    const onOpen = () => show();
    window.addEventListener(OPEN_EVENT, onOpen);
    let t = null;
    const onVisible = () => { if (!document.hidden) { document.removeEventListener("visibilitychange", onVisible); show(); } };
    if (AUTO_OPEN_AFTER_MS > 0 && !booked.current && window.location.pathname === "/") {
      t = setTimeout(() => {
        if (window.location.pathname !== "/") return; // auto pop-up is for the home page only
        // if the tab is in the background, wait until the visitor comes back to it
        if (document.hidden) document.addEventListener("visibilitychange", onVisible); else show();
      }, AUTO_OPEN_AFTER_MS);
    }
    return () => { window.removeEventListener(OPEN_EVENT, onOpen); clearTimeout(t); document.removeEventListener("visibilitychange", onVisible); document.documentElement.style.overflow = ""; };
  }, [show]);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    dlg.current?.querySelector("input")?.focus({ preventScroll: true });
    const onKey = (e) => {
      if (e.key === "Escape") { close(); return; }
      if (e.key !== "Tab") return;
      const f = [...dlg.current.querySelectorAll("button,[href],input,textarea")].filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  const fail = (field, msg) => { setBad(field); setError(msg); return false; };

  const submit = async (e) => {
    e.preventDefault();
    const f = e.target.elements;
    setError(""); setBad("");
    if (f.website.value) { setDone(true); return; } // spam trap
    const name = f.name.value.trim(), email = f.email.value.trim(), company = f.company.value.trim(), phone = f.phone.value.trim(), message = f.message.value.trim();
    if (!name) return fail("name", "Please enter your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return fail("email", "Please enter a valid work email.");
    if (message.length < 10) return fail("message", "Please tell us a little about your project.");
    setBusy(true);
    const res = await sendContactEmail({
      name, email, phone,
      message: `[Book a free 30-min consultation - from ${window.location.pathname}]\nCompany: ${company || "-"}\n\n${message}`,
    });
    setBusy(false);
    if (!res.success) { setError("Something went wrong. Please try again, or email hr@flairminds.com."); return; }
    booked.current = true;
    store(KEY, "1");
    setDone(true);
  };

  if (!open) return null;
  const cls = (n) => (bad === n ? styles.bad : "");

  return (
    <div className={styles.overlay} onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div className={styles.modal} ref={dlg} role="dialog" aria-modal="true" aria-labelledby="bkT" tabIndex={-1}>
        <button className={styles.x} type="button" aria-label="Close booking form" onClick={close}>&times;</button>
        <aside className={styles.side}>
          <span className={styles.tag}>Free consultation</span>
          <h2 id="bkT">Book a free 30-min consultation</h2>
          <p>Tell us what you&rsquo;re building. A senior engineer will reply with next steps, not a sales script.</p>
          <ul>
            <li><i />A 30-minute call with a senior engineer</li>
            <li><i />Honest advice on scope, approach and risks</li>
            <li><i />NDA before every discovery call</li>
          </ul>
        </aside>
        <div className={styles.main}>
          {done ? (
            <div className={styles.ok} role="status">
              <div className={styles.tick} />
              <h3>Thanks, we&rsquo;ve got your request.</h3>
              <p>A senior engineer will reply with next steps. You can also write to <a href="mailto:hr@flairminds.com">hr@flairminds.com</a>.</p>
            </div>
          ) : (
            <form className={styles.form} onSubmit={submit} noValidate onChange={() => { setError(""); setBad(""); }}>
              <div><h3>Your details</h3><p className={styles.sub}>Takes about a minute. We only use this to respond to your enquiry.</p></div>
              <div className={styles.row}>
                <label>Full name *<input name="name" autoComplete="name" maxLength={80} className={cls("name")} /></label>
                <label>Work email *<input name="email" type="email" autoComplete="email" maxLength={120} className={cls("email")} /></label>
              </div>
              <div className={styles.row}>
                <label>Company<input name="company" autoComplete="organization" maxLength={100} /></label>
                <label>Phone (optional)<input name="phone" type="tel" autoComplete="tel" maxLength={30} /></label>
              </div>
              <label>What are you building? *<textarea name="message" maxLength={1200} className={cls("message")} placeholder="A few lines about your project, goals or challenge" /></label>
              <label className={styles.hp} aria-hidden="true">Leave empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
              {error && <p className={styles.err} role="alert">{error}</p>}
              <button className={styles.go} type="submit" disabled={busy}>{busy ? "Sending..." : "Book my free consultation →"}</button>
              <p className={styles.note}>By submitting you agree to be contacted about your enquiry.</p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
