import { useRef } from "react";

import { CHANGELOG } from "@/lib/release";

type Props = {
  /** When true, footer spans full viewport width (login cover). */
  fullBleed?: boolean;
};

export default function ReleaseFooter({ fullBleed = false }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <footer className={`release${fullBleed ? " release-full" : ""}`}>
      <p>© Harrisons Sabah Sdn Bhd 2026</p>
      <div className="release-end">
        <button
          type="button"
          className="notes-open"
          onClick={() => {
            if (dialog.current && !dialog.current.open) dialog.current.showModal();
          }}
        >
          Release notes
        </button>
        <span className="version">v{CHANGELOG[0].version}</span>
      </div>
      <dialog
        id="release-notes"
        ref={dialog}
        className="notes"
        aria-labelledby="release-notes-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <h2 id="release-notes-title">Release notes</h2>
        {CHANGELOG.map((release) => (
          <article key={release.version}>
            <h3>
              Version {release.version}
              <time dateTime={release.date}>{release.dateLabel}</time>
            </h3>
            <ul>
              {release.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </article>
        ))}
        <button type="button" onClick={() => dialog.current?.close()}>
          Close
        </button>
      </dialog>
    </footer>
  );
}
