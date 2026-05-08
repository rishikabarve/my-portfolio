"use client";

import { useMemo, useState } from "react";

type NavItem = {
  label: string;
  href: string;
  iconText: string;
};

export function RetroHeader() {
  const [open, setOpen] = useState(false);

  const items = useMemo<NavItem[]>(
    () => [
      { label: "About", href: "#about", iconText: "📖" },
      { label: "Interests", href: "#interests", iconText: "★" },
      { label: "Projects", href: "#projects", iconText: "⚙" },
    ],
    [],
  );

  return (
    <div className="header-wrap">
      <div
        className="top"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "50px 36px",
          background: "#fff",
          borderBottom: "4px solid var(--ink)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
          <div
            style={{
              width: 150,
              height: 150,
              borderRadius: 999,
              overflow: "hidden",
              border: "4px solid var(--ink)",
              flex: "0 0 auto",
            }}
          >
            <img
              alt="Avatar"
              src="/profile.jpeg"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center",
              }}
            />
          </div>

          <div className="nameblock">
            <div
              style={{
                fontFamily: "var(--pixel)",
                fontSize: 28,
                lineHeight: 1.1,
                letterSpacing: 0.2,
              }}
            >
              Rishika Barve
            </div>
            <div style={{ marginTop: 8, color: "var(--muted)", fontSize: 16 }}>
              Computer Science graduate
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <a
            href="https://github.com/rishikabarve"
            target="_blank"
            rel="noreferrer"
            style={{
              width: 34,
              height: 34,
              borderRadius: 999,
              border: "2px solid var(--orange)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              textDecoration: "none",
              color: "var(--ink)",
              fontFamily: "var(--pixel)",
              fontSize: 9,
            }}
            aria-label="GitHub"
            title="GitHub"
          >
            gh
          </a>
          <a
            href="https://www.linkedin.com/in/rishika-barve-740257264/"
            target="_blank"
            rel="noreferrer"
            style={{
              width: 34,
              height: 34,
              borderRadius: 999,
              border: "2px solid var(--orange)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              textDecoration: "none",
              color: "var(--ink)",
              fontFamily: "var(--pixel)",
              fontSize: 10,
            }}
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            in
          </a>

          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            style={{
              width: 60,
              height: 52,
              border: "none",
              background: "transparent",
              cursor: "pointer",
              display: "grid",
              placeItems: "center",
            }}
          >
            {open ? (
              <span
                style={{ fontSize: 48, lineHeight: 1, color: "var(--ink)" }}
              >
                ×
              </span>
            ) : (
              <span aria-hidden style={{ display: "block" }}>
                <span
                  style={{
                    display: "block",
                    width: 36,
                    height: 3,
                    background: "var(--ink)",
                    borderRadius: 2,
                    margin: "4px 0",
                  }}
                />
                <span
                  style={{
                    display: "block",
                    width: 36,
                    height: 3,
                    background: "var(--ink)",
                    borderRadius: 2,
                    margin: "4px 0",
                  }}
                />
                <span
                  style={{
                    display: "block",
                    width: 36,
                    height: 3,
                    background: "var(--ink)",
                    borderRadius: 2,
                    margin: "4px 0",
                  }}
                />
              </span>
            )}
          </button>
        </div>
      </div>

      {open ? (
        <div
          className="expanded"
          style={{
            background: "#fff",
            borderTop: "4px solid var(--ink)",
            overflowY: "auto",
            WebkitOverflowScrolling: "touch",
          }}
        >
          <div style={{ padding: 22 }}>
            <div
              style={{
                background: "var(--orange)",
                border: "4px solid var(--ink)",
                padding: 10,
              }}
            >
              {items.map((it, idx) => (
                <div key={it.href}>
                  <a
                    href={it.href}
                    onClick={() => setOpen(false)}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "14px 8px",
                      color: "var(--ink)",
                      fontFamily: "var(--pixel)",
                      fontSize: 15,
                      textDecoration: "none",
                    }}
                  >
                    <span
                      aria-hidden
                      style={{
                        width: 40,
                        height: 40,
                        border: "3px solid var(--ink)",
                        background: "#efe9d6",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: "var(--pixel)",
                        fontSize: 14,
                      }}
                    >
                      {it.iconText}
                    </span>
                    <span>{it.label}</span>
                  </a>
                  {idx < items.length - 1 ? (
                    <div
                      aria-hidden
                      style={{
                        height: 2,
                        background: "var(--ink)",
                        opacity: 0.85,
                      }}
                    />
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

