import React, { useState } from 'react';
import '../Login.css'

/**
 * Frontend-only Login component (no storage, no API)
 * - Accepts only a registration number (validated by regex)
 * - Role must be chosen: 'student' or 'faculty'
 * - No localStorage, no API calls; success stored only in component state
 *
 * Adjust REGEX_REGNO to match your institution if necessary.
 */

const REGEX_REGNO = /^[A-Za-z0-9]{10}$/; // 6-12 alphanumeric chars

export default function Login() {
  const [regNo, setRegNo] = useState('');
  const [role, setRole] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [session, setSession] = useState(null); // in-memory only

  const validate = () => {
    if (!regNo) return 'Registration number is required.';
    if (!REGEX_REGNO.test(regNo)) {
      return 'Registration number must be 6–12 alphanumeric characters (no spaces or symbols).';
    }
    if (!role) return 'Please select your role.';
    if (!['student', 'faculty'].includes(role)) return 'Invalid role selected.';
    return null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const v = validate();
    if (v) {
      setError(v);
      return;
    }

    // Simulate processing (frontend-only)
    setLoading(true);
    setTimeout(() => {
      setSession({
        regNo,
        role,
        loggedAt: new Date().toISOString()
      });
      setLoading(false);
    }, 600);
  };

  const handleSignOut = () => {
    setSession(null); // clear in-memory session only
    setRegNo('');
    setRole('');
    setError('');
  };

  return (
    <div className="lp-shell">
      {!session ? (
        <div className="lp-card">
          <div className="lp-brand">ExamPortal</div>
          <p className="lp-lead">Sign in using your registration number</p>

          <form className="lp-form" onSubmit={handleSubmit} noValidate>
            <label className="lp-field">
              <span className="lp-label">Registration Number</span>
              <input
                className="lp-input"
                placeholder="e.g. ABC12345"
                value={regNo}
                onChange={(e) => setRegNo(e.target.value.trim())}
                maxLength={12}
                inputMode="text"
                aria-label="Registration number"
                aria-required="true"
              />
            </label>

            <label className="lp-field">
              <span className="lp-label">Role</span>
              <select
                className="lp-select"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                aria-label="Role"
                aria-required="true"
              >
                <option value="">Select role</option>
                <option value="student">Student</option>
                <option value="faculty">Faculty</option>
              </select>
            </label>

            {error && <div className="lp-error" role="alert">{error}</div>}

            <div className="lp-actions">
              <button className="lp-btn lp-btn-primary" type="submit" disabled={loading}>
                {loading ? 'Signing in…' : 'Sign in'}
              </button>
              <button
                type="button"
                className="lp-btn lp-btn-ghost"
                onClick={() => { setRegNo(''); setRole(''); setError(''); }}
                disabled={loading}
              >
                Clear
              </button>
            </div>

            <div className="lp-note">
              Only registration number + role allowed — no other sign-in options.
            </div>
          </form>
        </div>
      ) : (
        <div className="lp-card lp-success" role="status" aria-live="polite">
          <div className="lp-success-ico" aria-hidden>
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="11" fill="#0f172a" />
              <path d="M7.5 12.5l2.5 2.5L16.5 9" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          <h2 className="lp-title">Signed in</h2>

          <div className="lp-meta">
            <div><span className="meta-label">Role</span><span className="meta-val">{session.role}</span></div>
            <div><span className="meta-label">Registration</span><span className="meta-val">{session.regNo}</span></div>
          </div>

          <div className="lp-success-actions">
            <button
              className="lp-btn lp-btn-primary"
              onClick={() => alert(`Proceed to ${session.role} dashboard (demo only).`)}
            >
              Go to dashboard
            </button>

            <button className="lp-btn lp-btn-ghost" onClick={handleSignOut}>
              Sign out
            </button>
          </div>

          <div className="lp-foot">This demo is frontend-only. No storage or APIs used.</div>
        </div>
      )}
    </div>
  );
}
