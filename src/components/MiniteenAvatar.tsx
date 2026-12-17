import { cn } from '@/lib/utils';
import type { MiniteenAnimal } from '@/lib/types';

export function MiniteenAvatar({
  name,
  animal,
  color,
  blush,
  bg,
  size = 220,
  className,
  animate = true,
}: {
  name: string;
  animal: MiniteenAnimal;
  color: string;
  blush: string;
  bg: string;
  size?: number;
  className?: string;
  animate?: boolean;
}) {
  const light = `${bg}`;
  return (
    <svg
      viewBox="0 0 240 240"
      width={size}
      height={size}
      role="img"
      aria-label={`${name} MINITEEN character`}
      className={cn('overflow-visible', animate && 'float-soft', className)}
      style={{ ['--tilt' as string]: '0deg' }}
    >
      <defs>
        <radialGradient id={`halo-${name}`} cx="50%" cy="45%" r="50%">
          <stop offset="0%" stopColor={light} />
          <stop offset="100%" stopColor={light} stopOpacity="0" />
        </radialGradient>
        <filter id={`soft-${name}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      <circle cx="120" cy="118" r="92" fill={`url(#halo-${name})`} opacity="0.9" />
      <ellipse cx="120" cy="218" rx="58" ry="8" fill="#1A191D" opacity="0.08" filter={`url(#soft-${name})`} />

      {animal === 'rabbit' && (
        <g>
          <ellipse cx="88" cy="61" rx="16" ry="44" transform="rotate(-8 88 61)" fill={color} />
          <ellipse cx="88" cy="65" rx="8" ry="30" transform="rotate(-8 88 65)" fill={blush} opacity="0.65" />
          <ellipse cx="154" cy="61" rx="16" ry="44" transform="rotate(8 154 61)" fill={color} />
          <ellipse cx="154" cy="65" rx="8" ry="30" transform="rotate(8 154 65)" fill={blush} opacity="0.65" />
        </g>
      )}

      {animal === 'deer' && (
        <g stroke="#7A5B3B" strokeWidth="4" strokeLinecap="round" fill="none">
          <path d="M100 60v-20M100 40l-16-12M100 40l16-12M84 28l-4-12M116 28l4-12" />
          <path d="M140 60v-20M140 40l16-12M140 40l-16-12M156 28l4-12M124 28l-4-12" />
          <ellipse cx="86" cy="78" rx="14" ry="8" transform="rotate(-35 86 78)" fill={color} stroke="none" />
          <ellipse cx="154" cy="78" rx="14" ry="8" transform="rotate(35 154 78)" fill={color} stroke="none" />
        </g>
      )}

      {(animal === 'tiger' || animal === 'cat' || animal === 'fox' || animal === 'otter' || animal === 'puppy') && (
        <g>
          {animal === 'puppy' ? (
            <>
              <ellipse cx="67" cy="98" rx="24" ry="38" transform="rotate(20 67 98)" fill={color} />
              <ellipse cx="67" cy="104" rx="12" ry="24" transform="rotate(20 67 104)" fill={blush} opacity="0.55" />
              <ellipse cx="173" cy="98" rx="24" ry="38" transform="rotate(-20 173 98)" fill={color} />
              <ellipse cx="173" cy="104" rx="12" ry="24" transform="rotate(-20 173 104)" fill={blush} opacity="0.55" />
            </>
          ) : (
            <>
              <path d={`M74 92 L82 54 L116 78 Z`} fill={color} />
              <path d={`M166 92 L158 54 L124 78 Z`} fill={color} />
              <path d="M86 84 90 64 106 78Z" fill={blush} opacity="0.55" />
              <path d="M154 84 150 64 134 78Z" fill={blush} opacity="0.55" />
            </>
          )}
        </g>
      )}

      {animal === 'cat-trio' && (
        <g>
          <g transform="translate(-36 8) scale(0.72)">
            <path d="M86 96 L94 62 L124 82Z" fill={color} />
            <path d="M154 96 L146 62 L116 82Z" fill={color} />
            <ellipse cx="120" cy="118" rx="46" ry="40" fill={color} />
          </g>
          <g transform="translate(36 8) scale(0.72)">
            <path d="M86 96 L94 62 L124 82Z" fill={color} />
            <path d="M154 96 L146 62 L116 82Z" fill={color} />
            <ellipse cx="120" cy="118" rx="46" ry="40" fill={color} />
          </g>
        </g>
      )}

      {animal === 'sprout' && (
        <g>
          <path d="M120 66 C118 36 96 30 84 32 C84 54 100 68 120 66Z" fill="#7FA36B" />
          <path d="M120 66 C122 38 144 30 156 32 C156 54 140 68 120 66Z" fill="#9BB885" />
          <path d="M120 68 L120 86" stroke="#7FA36B" strokeWidth="5" strokeLinecap="round" />
        </g>
      )}

      {animal === 'fairy' && (
        <g>
          <path d="M72 96 C38 78 30 120 60 132 C52 154 84 162 94 140Z" fill={blush} opacity="0.75" />
          <path d="M168 96 C202 78 210 120 180 132 C188 154 156 162 146 140Z" fill={blush} opacity="0.75" />
          <path d="M188 46 l5 12 12 5 -12 5 -5 12 -5 -12 -12 -5 12 -5Z" fill="#E3B85B" />
          <path d="M120 54 v-16" stroke="#E3B85B" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}

      {animal === 'potato' && (
        <g fill={color} opacity="0.28">
          <circle cx="94" cy="84" r="4" />
          <circle cx="152" cy="98" r="3" />
          <circle cx="142" cy="70" r="3.5" />
          <circle cx="80" cy="122" r="3" />
        </g>
      )}

      {animal === 'tangerine' && (
        <g>
          <path d="M120 58 C132 40 152 38 162 46 C154 60 136 66 120 58Z" fill="#7FA36B" />
          <path d="M120 60 C116 46 104 38 94 38 C94 52 106 62 120 60Z" fill="#9BB885" />
        </g>
      )}

      {animal === 'cat-trio' ? (
        <>
          <Head shape="cat" color={color} blush={blush} translate={[-36, 8]} scale={0.72} face={false} />
          <Head shape="cat" color={color} blush={blush} translate={[36, 8]} scale={0.72} face={false} />
          <Head shape="cat" color={color} blush={blush} />
        </>
      ) : (
        <Head shape={animal} color={color} blush={blush} />
      )}

      {animal === 'tiger' && (
        <g stroke="#4B3427" strokeWidth="4" strokeLinecap="round" opacity="0.75">
          <path d="M88 88 l-2 -14M104 82 l-1 -12M152 88 l2 -14M136 82 l1 -12" />
        </g>
      )}

      {animal === 'fox' && (
        <g>
          <ellipse cx="120" cy="150" rx="30" ry="18" fill={blush} opacity="0.55" />
          <path d="M164 138 C188 142 184 170 164 168" stroke={color} strokeWidth="16" strokeLinecap="round" fill="none" />
          <path d="M164 168 C178 168 180 158 174 154" stroke={blush} strokeWidth="10" strokeLinecap="round" fill="none" />
        </g>
      )}

      {animal === 'otter' && (
        <g>
          <ellipse cx="120" cy="188" rx="52" ry="28" fill={color} opacity="0.22" />
          <ellipse cx="120" cy="168" rx="16" ry="20" fill={blush} opacity="0.6" />
        </g>
      )}

      {animal === 'rabbit' && (
        <g>
          <circle cx="184" cy="154" r="12" fill="#C94F55" />
          <path d="M184 142 C182 128 170 128 166 134" stroke="#7FA36B" strokeWidth="3" fill="none" />
        </g>
      )}

      {animal === 'deer' && (
        <g>
          <circle cx="186" cy="156" r="9" fill="#A97848" />
          <path d="M186 147 l0 -8" stroke="#A97848" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}

      {animal === 'fairy' && <circle cx="188" cy="154" r="7" fill="#E3B85B" opacity="0.9" />}
      {animal === 'sprout' && <path d="M188 152 l4 8 -8 2Z" fill="#7FA36B" />}
      {animal === 'potato' && <path d="M184 154 l8 4 -6 6Z" fill="#B48B58" opacity="0.7" />}
      {animal === 'tangerine' && <circle cx="186" cy="154" r="9" fill="#F1A23C" opacity="0.9" />}
    </svg>
  );
}

function Head({ shape, color, blush, translate, scale, face = true }: { shape: MiniteenAnimal; color: string; blush: string; translate?: [number, number]; scale?: number; face?: boolean }) {
  const transform = translate ? `translate(${translate[0]} ${translate[1]}) scale(${scale})` : undefined;
  const rx = shape === 'potato' ? 52 : shape === 'otter' ? 54 : 50;
  const ry = shape === 'potato' ? 42 : 46;
  return (
    <g transform={transform}>
      <ellipse cx="120" cy="120" rx={rx} ry={ry} fill={color} />
      {shape === 'potato' && (
        <ellipse cx="120" cy="120" rx={rx} ry={ry} fill="#fff" opacity="0.06" />
      )}
      {face && (
        <>
          <ellipse cx="98" cy="115" rx="5" ry="6.5" fill="#241F22" />
          <ellipse cx="142" cy="115" rx="5" ry="6.5" fill="#241F22" />
          <circle cx="99.5" cy="112.5" r="1.6" fill="#fff" />
          <circle cx="143.5" cy="112.5" r="1.6" fill="#fff" />
          <ellipse cx="120" cy="128" rx="3.4" ry="2.6" fill="#241F22" opacity="0.8" />
          <path d="M120 131 c0 6 -6 8 -10 4M120 131 c0 6 6 8 10 4" stroke="#241F22" strokeWidth="2" strokeLinecap="round" fill="none" />
          <ellipse cx="82" cy="132" rx="10" ry="6" fill={blush} opacity="0.72" />
          <ellipse cx="158" cy="132" rx="10" ry="6" fill={blush} opacity="0.72" />
        </>
      )}
      {shape === 'cat-trio' && (
        <>
          <ellipse cx="108" cy="118" rx="4" ry="5" fill="#241F22" />
          <ellipse cx="132" cy="118" rx="4" ry="5" fill="#241F22" />
          <path d="M115 128 q5 4 10 0" stroke="#241F22" strokeWidth="2" fill="none" strokeLinecap="round" />
        </>
      )}
    </g>
  );
}
