const FACES = ['front', 'right', 'back', 'left', 'top', 'bottom'] as const;

/**
 * The solid gold block, shared with Minute: a block, as in the chain, built in
 * CSS 3D and drawn without perspective so it keeps the isometric look. It turns
 * slowly on its vertical axis, and stands still at the isometric angle under
 * Reduce Motion and in print. Styles are `.gold-block` in globals.css.
 *
 * It is decoration, so it is hidden from assistive technology.
 */
export function GoldBlock({ size = 30 }: { size?: number }) {
  const edge = Math.round(size * 0.6);
  return (
    <span
      className='gold-block'
      aria-hidden='true'
      style={{ width: size, height: size, ['--edge' as string]: `${edge}px` }}
    >
      <span className='gold-block-cube'>
        {FACES.map((face) => (
          <span key={face} className={`gold-block-face gold-block-${face}`} />
        ))}
      </span>
    </span>
  );
}
