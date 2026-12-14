export function MascotEyes() {
  return (
    <>
      {["left", "right"].map(side => (
        <span key={side} className={`mascot-eye mascot-eye--${side}`} aria-hidden="true">
          <span className="mascot-eyelid"><span className="mascot-pupil" /></span>
        </span>
      ))}
    </>
  );
}
