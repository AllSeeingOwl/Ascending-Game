export function Rules({ onClose }: { onClose: () => void }) {
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label="Quick reference" onClick={onClose}>
      <div className="modal__body card" onClick={e => e.stopPropagation()}>
        <button className="btn btn--ghost btn--small modal__close" onClick={onClose} aria-label="Close">
          ✕
        </button>
        <h2>Quick reference</h2>
        <h3>Turn sequence</h3>
        <ol>
          <li>The player to your right picks a colour (question type) for you.</li>
          <li>Bet before you see the question: Safe +1 (no penalty), Confident +2 / −1, All-In +3 / −2.</li>
          <li>Answer by that question type's rules.</li>
          <li>Move up or down. You can't fall below the bottom tier.</li>
        </ol>
        <h3>The cake</h3>
        <p>
          Steps 1–4 are the coloured bottom layer, steps 5–8 the silver layer, step 9 the gold top. On silver you may try{' '}
          <em>An Actual Trivial Ascent</em> instead: answer as many questions in a row as your step number to jump straight
          to gold (Safe 3 attempts, Confident 2, All-In 1).
        </p>
        <h3>Winning</h3>
        <p>
          On gold, your opponents choose your <em>Seven Deadly Medley Challenge</em>: 60 seconds, 3 attempts, must be
          perfect. Pass it and you win. Fail and you stay on top and face a new one next turn.
        </p>
      </div>
    </div>
  )
}
