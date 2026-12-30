import type { ReactNode } from 'react'

/*
 * One drawing per article, keyed by its translation group, so EN and ES share it. Flat shapes on a 240 x 180 canvas.
 * Fills: k black, w white, g soft grey, o orange on top of a black or white shape, ob orange straight on the
 * background (white on the orange lead cover, where orange would vanish), obk the same but black there. sk and sw are black and white lines.
 */

const STAR = 'M0-20 5.9-8.1 19-6.2 9.5 3.1 11.8 16.2 0 10-11.8 16.2-9.5 3.1-19-6.2-5.9-8.1Z'
const HEART = 'M0 26C-34 4-30-22-14-22-6-22-1-17 0-11 1-17 6-22 14-22 30-22 34 4 0 26Z'
const PIN = 'M0 44C-10 24-28 12-28-10a28 28 0 0 1 56 0C28 12 10 24 0 44Z'

const Star = ({ x, y, s = 1, c }: { x: number; y: number; s?: number; c: string }) => <path className={c} d={STAR} transform={`translate(${x} ${y}) scale(${s})`} />
const Fork = ({ x, y = 90, c = 'k' }: { x: number; y?: number; c?: string }) => (
  <path className={c} transform={`translate(${x} ${y})`} d="M-10-46h4v24h4v-24h4v24h4v-24h4v28q0 8-6 10v38a4 4 0 0 1-8 0V-8q-6-2-6-10Z" />
)
const Knife = ({ x, y = 90, c = 'k' }: { x: number; y?: number; c?: string }) => (
  <path className={c} transform={`translate(${x} ${y})`} d="M-4-46q12 6 12 34v14h-4v44a4 4 0 0 1-8 0Z" />
)
const Browser = ({ children }: { children: ReactNode }) => (
  <>
    <rect className="w" x="42" y="32" width="156" height="116" />
    <path className="k" d="M42 32h156v18H42z" />
    <circle className="o" cx="52" cy="41" r="3" />
    <circle className="w" cx="62" cy="41" r="3" />
    <circle className="w" cx="72" cy="41" r="3" />
    {children}
  </>
)
const Map = () => (
  <>
    <path className="w" d="M44 60l50-16v92l-50 16zM146 60l50-16v92l-50 16z" />
    <path className="g" d="M94 44l52 16v92l-52-16z" />
    <path className="sk" strokeWidth="3" d="M44 118l50-24 52 30 50-34M70 52l14 87M168 53l-8 94" />
  </>
)
const Coins = ({ x, n, c }: { x: number; n: number; c: string }) => (
  <>{Array.from({ length: n }, (_, i) => <rect key={i} className={c} x={x} y={134 - i * 13} width="42" height="10" rx="5" />)}</>
)
const Chair = ({ x, y, c = 'k' }: { x: number; y: number; c?: string }) => <rect className={c} x={x - 9} y={y - 7} width="18" height="14" rx="5" />
const Cup = () => (
  <>
    <path className="k" d="M88 84h56v20a24 24 0 0 1-24 24h-8a24 24 0 0 1-24-24z" />
    <path className="sk" strokeWidth="6" d="M144 91h7a9 9 0 0 1 0 18h-8" />
    <path className="o" d="M78 132h76v5H78z" />
    <path className="sk" strokeWidth="3" d="M106 76q-5-6 0-11M118 76q-5-6 0-11M130 76q-5-6 0-11" />
  </>
)

const ART: Record<string, ReactNode> = {
  'allergen-menu': (
    <>
      <path className="w" d="M72 26h96v128H72z" />
      <path className="k" d="M100 40h40v6h-40z" />
      {[66, 90, 114, 138].map((y, i) => (
        <g key={y}>
          <path className="g" d={`M84 ${y - 3}h${[40, 32, 44, 28][i]}v6H84z`} />
          <circle className={i === 1 ? 'o' : 'k'} cx="152" cy={y} r="6" />
          {i % 2 ? <circle className="k" cx="136" cy={y} r="6" /> : null}
        </g>
      ))}
    </>
  ),
  'attract-tourists': (
    <>
      <path className="sk" strokeWidth="7" d="M98 58V38h44v20" />
      <rect className="k" x="50" y="56" width="140" height="92" rx="8" />
      <path className="ob" d="M66 148h16v8H66zM158 148h16v8h-16z" />
      <circle className="w" cx="120" cy="102" r="30" />
      <circle className="o" cx="120" cy="102" r="18" />
      <g transform="translate(0 30) scale(1 .7)"><Fork x={71} y={103} c="w" /><Knife x={168} y={103} c="w" /></g>
    </>
  ),
  'average-spend': (
    <>
      <Coins x={42} n={2} c="k" />
      <Coins x={99} n={5} c="k" />
      <Coins x={156} n={8} c="ob" />
      <path className="k" d="M32 148h176v4H32z" />
    </>
  ),
  'bad-review': (
    <>
      <path className="k" d="M36 40h168v80h-96l-26 26v-26H36z" />
      {[64, 92, 120, 148, 176].map((x, i) => <Star key={x} x={x} y={80} s={0.62} c={i ? 'dim' : 'o'} />)}
    </>
  ),
  'bar-customers': (
    <>
      <path className="k" d="M28 74h184v12H28z" />
      <path className="w" d="M60 44h16l-3 30H63zM112 44h16l-3 30h-10zM164 44h16l-3 30h-10z" />
      <path className="o" d="M63 54h10l-1.6 17h-6.8zM115 54h10l-1.6 17h-6.8zM167 54h10l-1.6 17h-6.8z" />
      {[68, 120, 172].map((x, i) => (
        <g key={x}>
          <rect className={i === 1 ? 'ob' : 'k'} x={x - 19} y="102" width="38" height="9" rx="4.5" />
          <path className="sk" strokeWidth="4" d={`M${x - 10} 111l-6 43M${x + 10} 111l6 43M${x - 13} 136h26`} />
        </g>
      ))}
    </>
  ),
  'bar-website': (
    <Browser>
      <path className="k" d="M86 66h68l-31 36v28h15v5h-36v-5h15v-28z" />
      <path className="o" d="M99 74h42l-21 24z" />
      <path className="sk" strokeWidth="3" d="M126 88l22-32" />
    </Browser>
  ),
  'chatgpt-recommendations': (
    <>
      <path className="w" d="M40 36h136v88H98l-26 24v-24H40z" />
      <circle className="k" cx="108" cy="80" r="28" />
      <circle className="w" cx="108" cy="80" r="17" />
      <g transform="translate(0 24) scale(1 .7)"><Fork x={62} y={80} /><Knife x={153} y={80} /></g>
      <path className="obk" d="M190 92q3 25 28 28-25 3-28 28-3-25-28-28 25-3 28-28z" />
    </>
  ),
  'coffee-shop-customers': (
    <>
      <path className="k" d="M84 38h72l4 14H80z" />
      <path className="w" d="M84 52h72l-9 102H93z" />
      <path className="o" d="M91 82h58l-3.6 40H94.6z" />
      <circle className="k" cx="120" cy="102" r="11" />
      <path className="so" strokeWidth="2.5" d="M114 110q3-6 6-8t6-8" />
    </>
  ),
  'coffee-shop-website': <Browser><g transform="translate(3 0)"><Cup /></g></Browser>,
  'compete-with-chains': (
    <>
      {[26, 164].map(x => (
        <g key={x}>
          <path className="k" d={`M${x} 34h50v116H${x}z`} />
          {[48, 68, 88, 108].map(y => <path key={y} className="w" d={`M${x + 10} ${y}h11v10h-11zM${x + 29} ${y}h11v10h-11z`} />)}
        </g>
      ))}
      <path className="w" d="M86 100h68v50H86z" />
      <path className="obk" d="M82 84h76l6 18H76z" />
      <path className="k" d="M94 112h16v38H94zM118 112h28v20h-28z" />
      <path className="k" d="M18 150h204v4H18z" />
    </>
  ),
  'delivery-commissions': (
    <>
      <path className="k" d="M114 94V34a60 60 0 1 0 60 60z" />
      <path className="w" d="M114 94V44a50 50 0 1 0 50 50z" />
      <path className="ob" d="M130 78V18a60 60 0 0 1 60 60z" />
      <circle className="k" cx="150" cy="58" r="6" />
      {[[88, 72], [92, 112], [126, 122], [74, 94], [138, 106]].map(([x, y]) => <circle key={x} className="k" cx={x} cy={y} r="6" />)}
    </>
  ),
  'digital-menu': (
    <>
      <rect className="k" x="78" y="18" width="84" height="144" rx="11" />
      <path className="w" d="M85 32h70v114H85z" />
      {[[92, 46], [126, 46], [92, 80]].map(([x, y]) => <g key={`${x}${y}`}><path className="k" d={`M${x} ${y}h22v22h-22z`} /><path className="w" d={`M${x + 4} ${y + 4}h14v14h-14z`} /><path className="k" d={`M${x + 8} ${y + 8}h6v6h-6z`} /></g>)}
      <path className="k" d="M126 80h7v7h-7zM140 80h8v7h-8zM133 87h7v8h-7zM126 95h7v7h-7zM140 95h8v7h-8zM117 60h5v8h-5zM117 78h5v12h-5z" />
      <path className="o" d="M92 118h56v14H92z" />
    </>
  ),
  'direct-bookings': (
    <>
      <path className="k" d="M34 124h172v9H34zM58 133h8v26h-8zM174 133h8v26h-8z" />
      <path className="w" d="M62 60h98v64H62z" />
      <path className="g" d="M160 60l22 64h-22z" />
      <path className="so" strokeWidth="9" d="M93 92l13 13 25-28" />
    </>
  ),
  'empty-weekdays': (
    <>
      {[12, 8, 14, 20, 56, 62].map((h, i) => {
        const x = 28 + i * 32
        return <g key={i}><path className="w" d={`M${x} 60h24v80h-24z`} /><path className={i > 3 ? 'k' : 'o'} d={`M${x} ${140 - h}h24v${h}h-24z`} /></g>
      })}
      <path className="k" d="M20 140h200v5H20z" />
    </>
  ),
  'food-photos': (
    <>
      <circle className="w" cx="120" cy="90" r="50" />
      <circle className="g" cx="120" cy="90" r="36" />
      <path className="o" d="M98 92a22 22 0 0 1 44 0z" />
      <path className="k" d="M98 96h44a22 22 0 0 1-44 0z" />
      <path className="sk" strokeWidth="6" d="M46 56V28h28M166 28h28v28M194 124v28h-28M74 152H46v-28" />
    </>
  ),
  'gift-cards': (
    <>
      <rect className="k" x="40" y="54" width="160" height="96" rx="7" />
      <path className="o" d="M82 54h14v96H82zM40 88h160v12H40z" />
      <path className="ob" d="M89 54C60 54 52 26 68 24c13-1 20 17 21 30zM89 54c29 0 37-28 21-30-13-1-20 17-21 30z" />
      <path className="w" d="M150 122h36v6h-36zM164 134h22v5h-22z" />
    </>
  ),
  'google-maps': <><Map /><path className="obk" d={PIN} transform="translate(120 66) scale(1.25)" /><circle className="w" cx="120" cy="53" r="12" /></>,
  'google-reviews': (
    <>
      <Star x={36} y={98} s={0.7} c="k" />
      <Star x={71} y={95} s={1} c="k" />
      <Star x={120} y={88} s={1.7} c="ob" />
      <Star x={169} y={95} s={1} c="k" />
      <Star x={204} y={98} s={0.7} c="k" />
    </>
  ),
  'group-bookings': (
    <>
      {[56, 88, 120, 152, 184].map((x, i) => <g key={x}><Chair x={x} y={50} c={i === 3 ? 'ob' : 'k'} /><Chair x={x} y={130} /></g>)}
      <rect className="k" x="36" y="64" width="168" height="52" rx="5" />
      {[56, 88, 120, 152, 184].map(x => <g key={x}><circle className="w" cx={x} cy="77" r="8" /><circle className="w" cx={x} cy="103" r="8" /></g>)}
    </>
  ),
  'hiring-web-designer': (
    <>
      <path className="w" d="M58 34h96v118H58z" />
      <path className="k" d="M86 26h40v15H86z" />
      {[62, 88, 114].map((y, i) => <g key={y}><path className={i === 2 ? 'so' : 'sk'} strokeWidth="5" d={`M70 ${y}l6 6 11-12`} /><path className="g" d={`M98 ${y - 3}h42v6H98z`} /></g>)}
      <g transform="translate(172 92) rotate(24)"><path className="k" d="M-9-56H9v12H-9zM-9 40H9L0 60z" /><path className="obk" d="M-9-44H9v84H-9z" /></g>
    </>
  ),
  'instagram-bookings': (
    <>
      <g transform="rotate(-5 108 96)">
        <path className="w" d="M56 36h104v124H56z" />
        <path className="k" d="M65 45h86v82H65z" />
        <circle className="w" cx="108" cy="86" r="29" />
        <circle className="o" cx="108" cy="86" r="17" />
      </g>
      <path className="obk" d="M148 22h56v42h-20l-8 10-8-10h-20z" />
      <path className="w" d={HEART} transform="translate(176 43) scale(.5)" />
    </>
  ),
  'low-season': (
    <>
      <path className="ob" d="M74 104a46 46 0 0 1 92 0z" />
      <path className="k" d="M24 104h192v6H24zM44 120h152v6H44zM68 136h104v6H68zM94 152h52v6H94z" />
      <path className="sk" strokeWidth="4" d="M40 52q8-10 16 0 8-10 16 0M176 38q7-9 14 0 7-9 14 0" />
    </>
  ),
  'menu-translation': (
    <>
      <path className="k" d="M34 30h98v72H78l-20 20v-20H34z" />
      <path className="w" d="M108 66h98v72h-24v20l-20-20h-54z" />
      <text className="w t" x="71" y="83">A</text>
      <text className="o t" x="157" y="119">Ñ</text>
    </>
  ),
  'more-customers': (
    <>
      {[104, 70, 118, 54, 86].map((y, i) => {
        const x = 48 + i * 36
        return <g key={x}><path className="w" d={`M${x - 3} 30h6v120h-6z`} /><path className="k" d={`M${x - 3} ${y}h6v${150 - y}h-6z`} /><rect className={i === 3 ? 'ob' : 'k'} x={x - 13} y={y - 9} width="26" height="18" rx="3" /></g>
      })}
    </>
  ),
  'no-shows': (
    <>
      <Fork x={42} />
      <Knife x={196} />
      <circle className="w" cx="120" cy="90" r="56" />
      <circle className="ring" cx="120" cy="90" r="42" />
      <path className="k" d="M118 54h4v8h-4zM118 118h4v8h-4zM84 88h8v4h-8zM148 88h8v4h-8z" />
      <path className="sk" strokeWidth="6" d="M120 90V68" />
      <path className="so" strokeWidth="6" d="M120 90l20 12" />
      <circle className="k" cx="120" cy="90" r="6" />
    </>
  ),
  'not-on-google-maps': (
    <>
      <Map />
      <circle className="w" cx="116" cy="80" r="40" />
      <circle className="sk" strokeWidth="9" cx="116" cy="80" r="40" />
      <path className="sk" strokeWidth="13" d="M146 111l32 34" />
      <path className="so" strokeWidth="4" strokeDasharray="6 5" d={PIN} transform="translate(116 77) scale(.6)" />
    </>
  ),
  'online-bookings': (
    <>
      <path className="w" d="M54 38h132v114H54z" />
      <path className="k" d="M54 38h132v26H54zM78 26h8v20h-8zM154 26h8v20h-8z" />
      {[0, 1, 2].flatMap(r => [0, 1, 2, 3, 4].map(c => (r === 1 && c === 3 ? null : <path key={`${r}${c}`} className="g" d={`M${66 + c * 23} ${75 + r * 25}h16v16h-16z`} />)))}
      <path className="o" d="M129 94h28v28h-28z" />
      <path className="sk" strokeWidth="4" d="M136 108l5 6 10-12" />
    </>
  ),
  'restaurant-advertising': (
    <>
      <path className="k" d="M60 72h34l70-36v104L94 106H60a17 17 0 0 1 0-34z" />
      <path className="o" d="M94 72h8v34h-8z" />
      <path className="k" d="M70 106h20l9 44H79z" />
      <path className="sob" strokeWidth="7" d="M180 66l18-12M184 88h24M180 110l18 12" />
    </>
  ),
  'restaurant-events': (
    <>
      <path className="w" d="M58 32h52q8 48-22 56v52h18v7H62v-7h18V88Q50 80 58 32z" />
      <path className="o" d="M60 54h48q-1 23-24 24-23-1-24-24z" />
      <path className="k" d="M144 46l52-14v14l-52 14z" />
      <path className="sk" strokeWidth="6" d="M147 50v76M193 38v74" />
      <ellipse className="k" cx="136" cy="127" rx="15" ry="11" />
      <ellipse className="k" cx="182" cy="113" rx="15" ry="11" />
    </>
  ),
  'restaurant-opening': (
    <>
      <path className="w" d="M50 66h140v86H50z" />
      <path className="k" d="M50 32h140l10 34H40z" />
      <path className="w" d="M80 32h23l-3 34H72zM137 32h23l8 34h-28z" />
      <path className="k" d="M64 82h52v44H64zM134 82h40v70h-40z" />
      <path className="o" d="M50 104h140v9H50z" />
      <path className="o" d="M120 108l-22-14v28zM120 108l22-14v28zM114 110l-12 32h11l9-30zM126 110l12 32h-11l-9-30z" />
      <circle className="w" cx="120" cy="108" r="5" />
      <path className="k" d="M32 152h176v4H32z" />
    </>
  ),
  'restaurant-promotions': (
    <>
      <g transform="rotate(-10 120 90)">
        <path className="k" d="M36 90l34-42h134v84H70z" />
        <circle className="hole" cx="70" cy="90" r="8" />
        <path className="o" d="M132 62h14v21h21v14h-21v21h-14V97h-21V83h21z" />
      </g>
    </>
  ),
  'restaurant-regulars': (
    <>
      <rect className="w" x="38" y="42" width="164" height="98" rx="6" />
      {Array.from({ length: 10 }, (_, i) => {
        const x = 62 + (i % 5) * 29, y = i < 5 ? 72 : 110
        return i < 7 ? <circle key={i} className="k" cx={x} cy={y} r="11" /> : i === 9 ? <Star key={i} x={x} y={y} s={0.8} c="o" /> : <circle key={i} className="g" cx={x} cy={y} r="11" />
      })}
    </>
  ),
  'restaurant-terrace': (
    <>
      <circle className="ob" cx="188" cy="46" r="18" />
      <path className="k" d="M42 78a64 54 0 0 1 128 0z" />
      <path className="w" d="M85 78q2-40 21-54 19 14 21 54z" />
      <path className="k" d="M103 78h6v76h-6zM70 112h72v7H70z" />
      <path className="sk" strokeWidth="5" d="M158 100l4 28h30M162 128l-5 26M190 128l4 26M54 100l-4 28H20M50 128l5 26M22 128l-4 26" />
    </>
  ),
  'restaurant-website': (
    <Browser>
      <path className="k" d="M78 118a42 42 0 0 1 84 0z" />
      <circle className="k" cx="120" cy="71" r="6" />
      <path className="o" d="M68 123h104v7H68z" />
      <path className="sw" strokeWidth="4" d="M92 108q5-14 18-18" />
    </Browser>
  ),
  tripadvisor: (
    <>
      <path className="k" d="M115 24h10v132h-10z" />
      <path className="ob" d="M66 36h104l18 15-18 15H66z" />
      <path className="w" d="M174 74H78L60 89l18 15h96z" />
      <path className="k" d="M84 112h72l18 13-18 13H84z" />
      <path className="k" d="M84 156h72v4H84z" />
      <Star x={118} y={51} s={0.5} c="k" />
      <path className="g" d="M90 86h70v6H90z" />
    </>
  ),
  'valentines-day': (
    <>
      <Fork x={42} />
      <Knife x={196} />
      <circle className="w" cx="120" cy="90" r="56" />
      <circle className="ring" cx="120" cy="90" r="44" />
      <path className="o" d={HEART} transform="translate(120 90) scale(1.05)" />
    </>
  ),
  'website-cost': (
    <>
      <path className="w" d="M76 24h88v132l-11-9-11 9-11-9-11 9-11-9-11 9-11-9-11 9z" />
      <path className="k" d="M90 38h36v7H90z" />
      {[60, 76, 92].map((y, i) => <g key={y}><path className="g" d={`M90 ${y}h${[34, 26, 38][i]}v5H90z`} /><path className="k" d={`M138 ${y}h12v5h-12z`} /></g>)}
      <path className="o" d="M90 110h60v20H90z" />
      <text className="k t" x="120" y="126" style={{ fontSize: 17 }}>€</text>
    </>
  ),
  'website-no-customers': (
    <>
      <path className="k" d="M110 20h20v14h-20zM160 44l8-8 9 9-8 8z" />
      <circle className="k" cx="120" cy="96" r="62" />
      <circle className="w" cx="120" cy="96" r="50" />
      <path className="o" d="M120 96V54a42 42 0 0 1 36.4 21z" />
      <path className="sk" strokeWidth="5" d="M120 96V60M120 96l31-18" />
      <circle className="k" cx="120" cy="96" r="6" />
      <path className="g" d="M118 134h4v8h-4zM74 94h8v4h-8zM158 94h8v4h-8z" />
    </>
  ),
  'whatsapp-bookings': (
    <>
      <path className="w" d="M36 34h116v50H60l-24 20z" />
      <path className="g" d="M52 48h78v7H52zM52 63h50v7H52z" />
      <path className="k" d="M90 96h114v66l-22-18H90z" />
      <path className="w" d="M106 112h42v7h-42zM106 126h26v6h-26z" />
      <path className="so" strokeWidth="5" d="M158 122l8 8 14-18M172 128l2 2 14-18" />
    </>
  ),
}

/** The article's drawing, or null for articles without one. */
export function articleArt(group: string): ReactNode {
  return Object.hasOwn(ART, group) ? ART[group] : null
}
