const dasar = {
  width: "1em",
  height: "1em",
  viewBox: "0 0 24 24",
  "aria-hidden": "true",
  focusable: "false",
};
const garis = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function IkonPutar(props) {
  return (
    <svg {...dasar} {...props}>
      <path fill="currentColor" d="M8 5v14l11-7z" />
    </svg>
  );
}

export function IkonJam(props) {
  return (
    <svg {...dasar} {...props}>
      <g {...garis}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </g>
    </svg>
  );
}

export function IkonDaftar(props) {
  return (
    <svg {...dasar} {...props}>
      <g {...garis}>
        <path d="M3 6l2 2 3-3M3 13l2 2 3-3M11 7h10M11 14h10M11 20h10M3 20h2" />
      </g>
    </svg>
  );
}

export function IkonBohlam(props) {
  return (
    <svg {...dasar} {...props}>
      <g {...garis}>
        <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" />
      </g>
    </svg>
  );
}

export function IkonYoutube(props) {
  return (
    <svg {...dasar} {...props}>
      <rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor" />
      <path fill="#fff" d="M10 9.2v5.6l5-2.8z" />
    </svg>
  );
}

export function IkonBagikan(props) {
  return (
    <svg {...dasar} {...props}>
      <path
        fill="currentColor"
        d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z"
      />
    </svg>
  );
}

export const ikonPerNama = {
  daftar: IkonDaftar,
  bohlam: IkonBohlam,
};
