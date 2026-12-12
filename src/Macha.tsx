export function App() {
  return (
    <main className="macha">
      <style>{`
        .macha {
          min-height: 100vh;
          min-height: 100svh;
          display: grid;
          place-content: center;
          justify-items: center;
          text-align: center;
          gap: 18px;
          padding: 28px;
          background: radial-gradient(ellipse at top, #193f80, #081832 75%);
          color: #fff;
        }
        .macha span {
          font-size: 64px;
          animation: ring .5s ease-in-out 4;
        }
        .macha h1 {
          margin: 0;
          color: #c1fc65;
          font-size: clamp(34px, 7vw, 64px);
        }
        .macha p {
          color: #eef5ff;
          max-width: 32ch;
          font-size: clamp(17px, 3vw, 21px);
        }
        @keyframes ring {
          25% { transform: rotate(-13deg) }
          75% { transform: rotate(13deg) }
        }
      `}</style>
      <span aria-hidden="true">📞</span>
      <h1>One call away, macha! 😄</h1>
      <p>Want to run this app? Give Macha a call. He’s got the magic switch! 😎</p>
    </main>
  )
}
