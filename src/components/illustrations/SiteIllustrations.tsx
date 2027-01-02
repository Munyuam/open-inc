type VisualProps = {
  className?: string;
};

const INK = "#1c1c1c";
const BLUE = "#0057b8";
const SKY = "#4a9be8";
const PALE = "#e4edf8";
const LINE = "#cfe1fa";
const WHITE = "#ffffff";

function Grid({ width = 800, height = 600 }: { width?: number; height?: number }) {
  const lines = [];
  for (let x = 80; x < width; x += 80) {
    lines.push(<line key={`v${x}`} x1={x} y1="0" x2={x} y2={height} />);
  }
  for (let y = 80; y < height; y += 80) {
    lines.push(<line key={`h${y}`} x1="0" y1={y} x2={width} y2={y} />);
  }
  return (
    <g stroke={LINE} strokeWidth="1" opacity="0.55">
      {lines}
    </g>
  );
}

export function ApproachIllustration({ className }: VisualProps) {
  return (
    <svg
      viewBox="0 0 640 800"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect width="640" height="800" fill={PALE} />
      <Grid width={640} height={800} />
      <circle cx="520" cy="140" r="150" fill={BLUE} opacity="0.12" />
      <circle cx="110" cy="690" r="130" fill={INK} opacity="0.06" />

      <path
        d="M320 110V690"
        stroke={BLUE}
        strokeWidth="3"
        strokeDasharray="10 12"
      />

      <g>
        <rect x="110" y="120" width="420" height="150" rx="22" fill={WHITE} stroke={LINE} strokeWidth="2" />
        <circle cx="170" cy="195" r="32" fill={BLUE} />
        <circle cx="159" cy="190" r="4" fill={WHITE} />
        <circle cx="181" cy="190" r="4" fill={WHITE} />
        <path d="M159 203Q170 213 181 203" stroke={WHITE} strokeWidth="3" fill="none" strokeLinecap="round" />
        <rect x="224" y="164" width="190" height="18" rx="9" fill={INK} />
        <rect x="224" y="198" width="250" height="12" rx="6" fill="#b9c8dd" />
        <rect x="224" y="222" width="160" height="12" rx="6" fill="#b9c8dd" />
      </g>

      <g>
        <rect x="150" y="320" width="420" height="150" rx="22" fill={INK} />
        <rect x="196" y="360" width="140" height="14" rx="7" fill={WHITE} />
        <rect x="196" y="390" width="90" height="10" rx="5" fill={SKY} />
        <g fill={BLUE}>
          <rect x="440" y="388" width="18" height="36" rx="4" />
          <rect x="466" y="368" width="18" height="56" rx="4" fill={SKY} />
          <rect x="492" y="348" width="18" height="76" rx="4" />
          <rect x="518" y="328" width="18" height="96" rx="4" fill={SKY} />
        </g>
        <circle cx="196" cy="438" r="6" fill={BLUE} />
        <circle cx="216" cy="438" r="6" fill={WHITE} opacity="0.3" />
      </g>

      <g>
        <rect x="110" y="520" width="420" height="150" rx="22" fill={WHITE} stroke={LINE} strokeWidth="2" />
        <circle cx="170" cy="595" r="32" fill={INK} />
        <circle cx="159" cy="589" r="4" fill={WHITE} />
        <circle cx="181" cy="589" r="4" fill={WHITE} />
        <path d="M159 602Q170 612 181 602" stroke={SKY} strokeWidth="3" fill="none" strokeLinecap="round" />
        <rect x="224" y="564" width="170" height="18" rx="9" fill={INK} />
        <rect x="224" y="598" width="240" height="12" rx="6" fill="#b9c8dd" />
        <rect x="224" y="622" width="130" height="12" rx="6" fill="#b9c8dd" />
      </g>

      <circle cx="320" cy="130" r="10" fill={BLUE} />
      <circle cx="320" cy="395" r="10" fill={BLUE} />
      <circle cx="320" cy="700" r="10" fill={BLUE} />
    </svg>
  );
}

export function ProductsIllustration({ className }: VisualProps) {
  return (
    <svg
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect width="800" height="600" fill={PALE} />
      <Grid />
      <circle cx="660" cy="130" r="150" fill={BLUE} opacity="0.14" />
      <circle cx="120" cy="510" r="120" fill={INK} opacity="0.05" />

      <rect x="120" y="110" width="430" height="370" rx="26" fill={WHITE} stroke={LINE} strokeWidth="2" />
      <path d="M120 160h430" stroke={LINE} strokeWidth="2" />
      <circle cx="160" cy="136" r="8" fill={BLUE} />
      <circle cx="188" cy="136" r="8" fill={INK} opacity="0.2" />
      <circle cx="216" cy="136" r="8" fill={INK} opacity="0.12" />

      <rect x="160" y="204" width="150" height="18" rx="9" fill={INK} />
      <rect x="160" y="238" width="220" height="11" rx="5.5" fill="#b9c8dd" />

      <rect x="160" y="290" width="160" height="150" rx="18" fill={INK} />
      <rect x="184" y="318" width="70" height="10" rx="5" fill={SKY} />
      <rect x="184" y="344" width="110" height="8" rx="4" fill={WHITE} opacity="0.35" />
      <g fill={BLUE}>
        <rect x="184" y="386" width="16" height="28" rx="4" />
        <rect x="208" y="372" width="16" height="42" rx="4" fill={SKY} />
        <rect x="232" y="356" width="16" height="58" rx="4" />
        <rect x="256" y="340" width="16" height="74" rx="4" fill={SKY} />
      </g>

      <rect x="344" y="290" width="170" height="70" rx="16" fill={BLUE} />
      <rect x="368" y="312" width="90" height="12" rx="6" fill={WHITE} />
      <rect x="368" y="332" width="56" height="8" rx="4" fill={WHITE} opacity="0.7" />
      <rect x="344" y="374" width="170" height="66" rx="16" fill={PALE} stroke={LINE} strokeWidth="2" />
      <circle cx="380" cy="407" r="16" fill={INK} />
      <path d="M374 407l5 5 9-10" stroke={WHITE} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="410" y="396" width="76" height="10" rx="5" fill={INK} opacity="0.8" />
      <rect x="410" y="414" width="50" height="8" rx="4" fill="#9fb2ca" />

      <rect x="520" y="230" width="200" height="260" rx="24" fill={INK} />
      <circle cx="564" cy="274" r="18" fill={BLUE} />
      <rect x="596" y="264" width="90" height="12" rx="6" fill={WHITE} />
      <rect x="596" y="286" width="56" height="8" rx="4" fill={WHITE} opacity="0.45" />
      <rect x="548" y="330" width="144" height="1" fill={WHITE} opacity="0.15" />
      <g fill={WHITE} opacity="0.8">
        <rect x="548" y="352" width="96" height="10" rx="5" />
        <rect x="548" y="386" width="120" height="10" rx="5" />
        <rect x="548" y="420" width="80" height="10" rx="5" />
      </g>
      <g fill={BLUE}>
        <circle cx="668" cy="357" r="5" />
        <circle cx="668" cy="391" r="5" fill={SKY} />
        <circle cx="668" cy="425" r="5" />
      </g>
      <rect x="548" y="454" width="144" height="4" rx="2" fill={WHITE} opacity="0.12" />
      <rect x="548" y="404" width="144" height="4" rx="2" fill={WHITE} opacity="0.12" />

      <rect x="70" y="420" width="160" height="96" rx="18" fill={BLUE} />
      <circle cx="108" cy="454" r="16" fill={WHITE} />
      <circle cx="102" cy="451" r="2.5" fill={INK} />
      <circle cx="114" cy="451" r="2.5" fill={INK} />
      <path d="M102 458Q108 463 114 458" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
      <rect x="136" y="444" width="70" height="10" rx="5" fill={WHITE} />
      <rect x="136" y="464" width="46" height="8" rx="4" fill={WHITE} opacity="0.65" />
      <rect x="94" y="488" width="112" height="8" rx="4" fill={WHITE} opacity="0.35" />
    </svg>
  );
}

export function ExpertiseIllustration({ className }: VisualProps) {
  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect width="800" height="500" fill={PALE} />
      <Grid width={800} height={500} />
      <circle cx="640" cy="100" r="130" fill={BLUE} opacity="0.13" />

      <g fill={INK}>
        <rect x="110" y="310" width="180" height="80" rx="16" />
        <rect x="320" y="310" width="180" height="80" rx="16" />
        <rect x="530" y="310" width="180" height="80" rx="16" />
      </g>
      <g fill={BLUE}>
        <rect x="110" y="220" width="180" height="70" rx="16" />
        <rect x="320" y="220" width="180" height="70" rx="16" fill={SKY} />
        <rect x="530" y="220" width="180" height="70" rx="16" />
      </g>
      <g fill={WHITE} stroke={LINE} strokeWidth="2">
        <rect x="110" y="130" width="180" height="70" rx="16" />
        <rect x="320" y="130" width="180" height="70" rx="16" />
        <rect x="530" y="130" width="180" height="70" rx="16" />
      </g>

      <g stroke={INK} strokeWidth="2" opacity="0.35">
        <path d="M200 130V110M410 130V110M620 130V110" />
        <path d="M200 110H620" />
        <path d="M200 200V220M410 200V220M620 200V220" />
        <path d="M200 290V310M410 290V310M620 290V310" />
        <path d="M290 255H320M500 255H530" />
      </g>

      <g fill={INK}>
        <rect x="138" y="158" width="70" height="12" rx="6" />
        <rect x="348" y="158" width="70" height="12" rx="6" />
        <rect x="558" y="158" width="70" height="12" rx="6" />
      </g>
      <g fill={WHITE}>
        <rect x="138" y="248" width="90" height="12" rx="6" />
        <rect x="348" y="248" width="90" height="12" rx="6" />
        <rect x="558" y="248" width="90" height="12" rx="6" />
      </g>
      <g fill={SKY}>
        <rect x="138" y="340" width="60" height="10" rx="5" />
        <rect x="348" y="340" width="60" height="10" rx="5" fill={WHITE} />
        <rect x="558" y="340" width="60" height="10" rx="5" />
      </g>
      <g fill={WHITE} opacity="0.45">
        <rect x="138" y="360" width="110" height="8" rx="4" />
        <rect x="348" y="360" width="110" height="8" rx="4" />
        <rect x="558" y="360" width="110" height="8" rx="4" />
      </g>

      <circle cx="410" cy="110" r="14" fill={INK} />
      <circle cx="410" cy="110" r="5" fill={BLUE} />

      <rect x="70" y="430" width="660" height="3" rx="1.5" fill={INK} opacity="0.15" />
    </svg>
  );
}

export function CompanyIllustration({ className }: VisualProps) {
  return (
    <svg
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect width="800" height="600" fill={PALE} />
      <Grid />
      <circle cx="140" cy="120" r="140" fill={BLUE} opacity="0.12" />

      <rect x="110" y="170" width="170" height="320" rx="20" fill={WHITE} stroke={LINE} strokeWidth="2" />
      <rect x="315" y="110" width="170" height="380" rx="20" fill={INK} />
      <rect x="520" y="170" width="170" height="320" rx="20" fill={WHITE} stroke={LINE} strokeWidth="2" />

      <circle cx="195" cy="220" r="26" fill={BLUE} />
      <circle cx="186" cy="216" r="3.5" fill={WHITE} />
      <circle cx="204" cy="216" r="3.5" fill={WHITE} />
      <path d="M186 226Q195 234 204 226" stroke={WHITE} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <circle cx="400" cy="160" r="26" fill={WHITE} />
      <circle cx="391" cy="156" r="3.5" fill={INK} />
      <circle cx="409" cy="156" r="3.5" fill={INK} />
      <path d="M391 166Q400 174 409 166" stroke={BLUE} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <circle cx="605" cy="220" r="26" fill={BLUE} />
      <circle cx="596" cy="216" r="3.5" fill={WHITE} />
      <circle cx="614" cy="216" r="3.5" fill={WHITE} />
      <path d="M596 226Q605 234 614 226" stroke={WHITE} strokeWidth="2.5" fill="none" strokeLinecap="round" />

      <g fill={INK}>
        <rect x="146" y="280" width="98" height="14" rx="7" />
        <rect x="146" y="310" width="70" height="9" rx="4.5" fill="#9fb2ca" />
        <rect x="146" y="352" width="98" height="10" rx="5" fill="#b9c8dd" />
        <rect x="146" y="374" width="80" height="10" rx="5" fill="#b9c8dd" />
        <rect x="146" y="418" width="98" height="14" rx="7" />
      </g>
      <g fill={WHITE}>
        <rect x="351" y="220" width="98" height="14" rx="7" />
        <rect x="351" y="250" width="70" height="9" rx="4.5" fill={SKY} />
        <rect x="351" y="300" width="98" height="10" rx="5" opacity="0.75" />
        <rect x="351" y="322" width="80" height="10" rx="5" opacity="0.5" />
        <rect x="351" y="374" width="98" height="10" rx="5" opacity="0.75" />
        <rect x="351" y="396" width="60" height="10" rx="5" opacity="0.5" />
        <rect x="351" y="434" width="98" height="14" rx="7" fill={BLUE} />
      </g>
      <g fill={INK}>
        <rect x="556" y="280" width="98" height="14" rx="7" />
        <rect x="556" y="310" width="70" height="9" rx="4.5" fill="#9fb2ca" />
        <rect x="556" y="352" width="98" height="10" rx="5" fill="#b9c8dd" />
        <rect x="556" y="374" width="80" height="10" rx="5" fill="#b9c8dd" />
        <rect x="556" y="418" width="98" height="14" rx="7" />
      </g>

      <path d="M280 340H315M485 340H520" stroke={INK} strokeWidth="3" strokeDasharray="8 8" />

      <rect x="110" y="510" width="580" height="3" rx="1.5" fill={INK} opacity="0.15" />
      <rect x="330" y="528" width="140" height="12" rx="6" fill={BLUE} />
      <rect x="370" y="552" width="60" height="8" rx="4" fill={INK} opacity="0.3" />
    </svg>
  );
}

export function ContactIllustration({ className }: VisualProps) {
  return (
    <svg
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect width="800" height="600" fill={PALE} />
      <Grid />
      <circle cx="650" cy="480" r="150" fill={BLUE} opacity="0.12" />

      <rect x="150" y="180" width="380" height="260" rx="24" fill={WHITE} stroke={LINE} strokeWidth="2" />
      <path d="M150 202L340 330L530 202" fill="none" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <path d="M150 420L290 316M530 420L390 316" stroke={INK} strokeWidth="3" opacity="0.35" />

      <rect x="500" y="110" width="210" height="130" rx="24" fill={INK} />
      <path d="M536 240l-6 34 38-34" fill={INK} />
      <rect x="532" y="150" width="120" height="12" rx="6" fill={WHITE} />
      <rect x="532" y="174" width="80" height="9" rx="4.5" fill={SKY} />
      <circle cx="564" cy="208" r="4" fill={WHITE} />
      <circle cx="584" cy="208" r="4" fill={WHITE} />
      <path d="M564 219Q574 227 584 219" stroke={SKY} strokeWidth="3" fill="none" strokeLinecap="round" />

      <rect x="90" y="330" width="190" height="120" rx="24" fill={BLUE} />
      <path d="M244 450l8 34-40-34" fill={BLUE} />
      <circle cx="136" cy="388" r="16" fill={WHITE} />
      <rect x="164" y="378" width="80" height="10" rx="5" fill={WHITE} />
      <rect x="164" y="398" width="54" height="8" rx="4" fill={WHITE} opacity="0.65" />

      <g stroke={BLUE} strokeWidth="3" fill="none" opacity="0.65">
        <path d="M462 130a64 64 0 0 1 60-28" strokeLinecap="round" />
        <path d="M478 120a40 40 0 0 1 36-16" strokeLinecap="round" />
      </g>
      <circle cx="640" cy="300" r="10" fill={BLUE} />
      <circle cx="680" cy="350" r="6" fill={INK} opacity="0.4" />
      <circle cx="620" cy="360" r="6" fill={SKY} />

      <rect x="300" y="470" width="230" height="60" rx="30" fill={WHITE} stroke={LINE} strokeWidth="2" />
      <circle cx="336" cy="500" r="14" fill={INK} />
      <path d="M330 500l4 4 8-9" stroke={WHITE} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="366" y="488" width="120" height="10" rx="5" fill={INK} opacity="0.8" />
      <rect x="366" y="506" width="74" height="8" rx="4" fill="#9fb2ca" />
    </svg>
  );
}

export function SubsidiariesIllustration({ className }: VisualProps) {
  return (
    <svg
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect width="800" height="600" fill={PALE} />
      <Grid />
      <circle cx="660" cy="120" r="140" fill={BLUE} opacity="0.12" />

      <rect x="280" y="90" width="240" height="110" rx="22" fill={INK} />
      <circle cx="332" cy="145" r="24" fill={BLUE} />
      <circle cx="332" cy="145" r="9" fill={WHITE} />
      <rect x="372" y="128" width="110" height="14" rx="7" fill={WHITE} />
      <rect x="372" y="154" width="74" height="9" rx="4.5" fill={SKY} />

      <path d="M400 200V270M165 270H635M165 270V330M400 270V330M635 270V330" stroke={INK} strokeWidth="3" fill="none" strokeLinejoin="round" />
      <circle cx="400" cy="270" r="8" fill={BLUE} />

      <g>
        <rect x="75" y="330" width="180" height="150" rx="20" fill={WHITE} stroke={LINE} strokeWidth="2" />
        <circle cx="120" cy="375" r="20" fill={BLUE} />
        <circle cx="113" cy="371" r="3" fill={WHITE} />
        <circle cx="127" cy="371" r="3" fill={WHITE} />
        <path d="M113 380Q120 386 127 380" stroke={WHITE} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <rect x="104" y="415" width="120" height="12" rx="6" fill={INK} />
        <rect x="104" y="439" width="84" height="9" rx="4.5" fill="#9fb2ca" />
        <rect x="104" y="462" width="100" height="9" rx="4.5" fill="#b9c8dd" />
      </g>
      <g>
        <rect x="310" y="330" width="180" height="150" rx="20" fill={BLUE} />
        <circle cx="355" cy="375" r="20" fill={WHITE} />
        <circle cx="348" cy="371" r="3" fill={BLUE} />
        <circle cx="362" cy="371" r="3" fill={BLUE} />
        <path d="M348 380Q355 386 362 380" stroke={BLUE} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <rect x="339" y="415" width="120" height="12" rx="6" fill={WHITE} />
        <rect x="339" y="439" width="84" height="9" rx="4.5" fill={WHITE} opacity="0.7" />
        <rect x="339" y="462" width="100" height="9" rx="4.5" fill={WHITE} opacity="0.5" />
      </g>
      <g>
        <rect x="545" y="330" width="180" height="150" rx="20" fill={WHITE} stroke={LINE} strokeWidth="2" />
        <circle cx="590" cy="375" r="20" fill={INK} />
        <circle cx="583" cy="371" r="3" fill={WHITE} />
        <circle cx="597" cy="371" r="3" fill={WHITE} />
        <path d="M583 380Q590 386 597 380" stroke={SKY} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <rect x="574" y="415" width="120" height="12" rx="6" fill={INK} />
        <rect x="574" y="439" width="84" height="9" rx="4.5" fill="#9fb2ca" />
        <rect x="574" y="462" width="100" height="9" rx="4.5" fill="#b9c8dd" />
      </g>

      <rect x="75" y="530" width="650" height="3" rx="1.5" fill={INK} opacity="0.12" />
    </svg>
  );
}

export function ProductVisual({
  slug,
  className,
}: VisualProps & { slug: string }) {
  if (slug === "budgtr") {
    return (
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        focusable="false"
        className={className}
      >
        <rect width="800" height="500" fill={PALE} />
        <Grid width={800} height={500} />
        <circle cx="660" cy="100" r="130" fill={BLUE} opacity="0.14" />

        <rect x="120" y="110" width="310" height="300" rx="26" fill={INK} />
        <rect x="160" y="150" width="120" height="14" rx="7" fill={WHITE} />
        <rect x="160" y="178" width="80" height="10" rx="5" fill={SKY} />
        <rect x="160" y="220" width="230" height="110" rx="18" fill={WHITE} opacity="0.08" />
        <rect x="184" y="246" width="70" height="9" rx="4.5" fill={WHITE} opacity="0.6" />
        <rect x="184" y="270" width="120" height="22" rx="8" fill={WHITE} />
        <g fill={BLUE}>
          <rect x="160" y="352" width="40" height="24" rx="8" />
          <rect x="212" y="340" width="40" height="36" rx="8" fill={SKY} />
          <rect x="264" y="324" width="40" height="52" rx="8" />
          <rect x="316" y="306" width="40" height="70" rx="8" fill={SKY} />
        </g>
        <circle cx="388" cy="368" r="16" fill={WHITE} />
        <path d="M381 368l5 5 10-11" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="470" y="160" width="220" height="260" rx="26" fill={WHITE} stroke={LINE} strokeWidth="2" />
        <circle cx="524" cy="216" r="26" fill={BLUE} />
        <path d="M513 216h22M524 205v22" stroke={WHITE} strokeWidth="4" strokeLinecap="round" />
        <rect x="566" y="204" width="90" height="12" rx="6" fill={INK} />
        <rect x="566" y="226" width="56" height="8" rx="4" fill="#9fb2ca" />
        <rect x="500" y="270" width="160" height="2" fill={INK} opacity="0.1" />
        <g>
          <circle cx="514" cy="304" r="10" fill={BLUE} />
          <rect x="538" y="298" width="100" height="11" rx="5.5" fill={INK} opacity="0.8" />
          <circle cx="514" cy="342" r="10" fill={SKY} />
          <rect x="538" y="336" width="80" height="11" rx="5.5" fill={INK} opacity="0.8" />
          <circle cx="514" cy="380" r="10" fill={INK} opacity="0.5" />
          <rect x="538" y="374" width="110" height="11" rx="5.5" fill={INK} opacity="0.8" />
        </g>

        <rect x="80" y="360" width="150" height="94" rx="20" fill={BLUE} />
        <rect x="104" y="384" width="40" height="28" rx="6" fill={WHITE} />
        <rect x="110" y="396" width="28" height="5" rx="2.5" fill={BLUE} />
        <rect x="156" y="388" width="52" height="10" rx="5" fill={WHITE} />
        <rect x="156" y="408" width="34" height="7" rx="3.5" fill={WHITE} opacity="0.65" />
        <rect x="104" y="428" width="104" height="7" rx="3.5" fill={WHITE} opacity="0.4" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect width="800" height="500" fill={PALE} />
      <Grid width={800} height={500} />
      <circle cx="130" cy="420" r="120" fill={BLUE} opacity="0.1" />

      <rect x="170" y="110" width="460" height="290" rx="24" fill={WHITE} stroke={LINE} strokeWidth="2" />
      <rect x="170" y="110" width="460" height="58" rx="24" fill={INK} />
      <rect x="170" y="140" width="460" height="28" fill={INK} />
      <circle cx="208" cy="139" r="8" fill={BLUE} />
      <circle cx="236" cy="139" r="8" fill={SKY} opacity="0.7" />
      <circle cx="264" cy="139" r="8" fill={WHITE} opacity="0.35" />

      <rect x="210" y="202" width="150" height="16" rx="8" fill={INK} />
      <rect x="210" y="230" width="220" height="10" rx="5" fill="#b9c8dd" />

      <g fill="none" stroke={BLUE} strokeWidth="3" strokeDasharray="8 8">
        <rect x="210" y="272" width="120" height="80" rx="12" />
        <circle cx="410" cy="312" r="40" />
        <path d="M530 352V270l50-30 50 30v82z" />
      </g>
      <rect x="350" y="272" width="120" height="80" rx="12" fill={BLUE} opacity="0.14" />
      <circle cx="410" cy="312" r="14" fill={BLUE} />
      <rect x="554" y="300" width="52" height="10" rx="5" fill={INK} opacity="0.55" />
      <rect x="562" y="320" width="36" height="8" rx="4" fill="#9fb2ca" />

      <g fill={INK} opacity="0.25">
        <rect x="210" y="372" width="180" height="8" rx="4" />
        <rect x="410" y="372" width="130" height="8" rx="4" />
      </g>

      <circle cx="640" cy="120" r="26" fill={BLUE} />
      <path d="M629 120h22M640 109v22" stroke={WHITE} strokeWidth="4" strokeLinecap="round" />
      <circle cx="120" cy="110" r="18" fill={INK} />
      <circle cx="120" cy="110" r="7" fill={BLUE} />
      <rect x="520" y="430" width="180" height="40" rx="20" fill={INK} />
      <rect x="546" y="445" width="90" height="10" rx="5" fill={WHITE} />
      <circle cx="670" cy="450" r="8" fill={BLUE} />
    </svg>
  );
}
