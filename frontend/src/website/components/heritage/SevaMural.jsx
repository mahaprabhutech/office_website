import { Images } from 'lucide-react';
import { useOnScreen } from '../../motion/Motion';
import { useGallery, Painting } from './Paintings';

export default function SevaMural() {
  const { open } = useGallery();
  const [area, visible] = useOnScreen();
  return (
    <div className="seva-mural" ref={area}>
      <div className="mural-heading container">
        <span lang="or">ଜୟ ଜଗନ୍ନାଥ</span>
        <p>
          In Odisha, we call the care of cows <em>gau seva.</em> It inspires our work on GauMitra
          and Jeev Sathi.
        </p>
        <button type="button" aria-haspopup="dialog" onClick={() => open('gau-seva')}>
          <Images size={18} /> View art gallery
        </button>
      </div>
      <button
        type="button"
        className="mural-painting"
        onClick={() => open('gau-seva')}
        aria-label="Open the Jagannath and Gau Mata worship painting"
        aria-haspopup="dialog"
      >
        <Painting
          name="gau-seva"
          sizes="(max-width: 760px) 100vw, (max-width: 1640px) 92vw, 1500px"
        />
        {visible &&
          [17.8, 42.6, 50, 57.5].map((x, i) => (
            <i
              key={x}
              aria-hidden="true"
              className="lamp-glow"
              style={{
                left: x + '%',
                top: i === 0 ? '51%' : '71%',
                animationDelay: i * -0.37 + 's',
              }}
            />
          ))}
      </button>
    </div>
  );
}
