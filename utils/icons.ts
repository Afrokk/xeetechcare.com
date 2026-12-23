import { faInstagram, faTiktok, faTwitter, faYoutube } from '@fortawesome/free-brands-svg-icons';

export const brandIcons = {
  youtube: faYoutube.icon,
  instagram: faInstagram.icon,
  twitter: faTwitter.icon,
  tiktok: faTiktok.icon,
};

/** Drawn on a 24x24 grid. */
export const lineIcons = {
  phones:
    'M9 2h6a2.5 2.5 0 0 1 2.5 2.5v15A2.5 2.5 0 0 1 15 22H9a2.5 2.5 0 0 1-2.5-2.5v-15A2.5 2.5 0 0 1 9 2zM11 18.75h2',
  tv: 'M4 4.5h16A1.5 1.5 0 0 1 21.5 6v9.5A1.5 1.5 0 0 1 20 17H4a1.5 1.5 0 0 1-1.5-1.5V6A1.5 1.5 0 0 1 4 4.5zM7 20.5l1.5-3.5M17 20.5 15.5 17',
  vacuum:
    'M2.5 16v-2.5A3.5 3.5 0 0 1 6 10h12a3.5 3.5 0 0 1 3.5 3.5V16zM9 10V7.5A1.5 1.5 0 0 1 10.5 6h3A1.5 1.5 0 0 1 15 7.5V10M6.5 16v2M17.5 16v2M6 13h3',
  glasses:
    'M2.5 10H10v3a3.75 3.75 0 0 1-7.5 0zM14 10h7.5v3a3.75 3.75 0 0 1-7.5 0zM10 11.25h4M2.5 10 5 6M21.5 10 19 6',
  everything:
    'M4.5 3.5h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1zM4.5 13.5h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1zM14.5 13.5h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1zM17 3.5v7M13.5 7h7',
  arrow: 'M6.5 17.5l11-11M8.5 6.5h9v9',
  eye: 'M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12zM12 9.25a2.75 2.75 0 1 1 0 5.5 2.75 2.75 0 0 1 0-5.5z',
  video:
    'M4.5 6h9A1.5 1.5 0 0 1 15 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 3 16.5v-9A1.5 1.5 0 0 1 4.5 6zM15 10.5l6-3.5v10l-6-3.5',
  calendar:
    'M5 5h14a1.5 1.5 0 0 1 1.5 1.5v12A1.5 1.5 0 0 1 19 20H5a1.5 1.5 0 0 1-1.5-1.5v-12A1.5 1.5 0 0 1 5 5zM3.5 10h17M8 3v4M16 3v4',
  mail: 'M4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5v-11A1.5 1.5 0 0 1 4.5 5zM3.5 6.5 12 13l8.5-6.5',
};

export type IconName = keyof typeof brandIcons | keyof typeof lineIcons;
