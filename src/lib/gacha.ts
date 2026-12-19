import shadowWarriorImg from '../assets/images/anime_shadow_warrior_1797632585192.jpg';
import crimsonSamuraiImg from '../assets/images/anime_crimson_samurai_1797632587099.jpg';
import cosmicNebulaImg from '../assets/images/anime_cosmic_nebula_1797632584732.jpg';
import sakuraMoonImg from '../assets/images/anime_sakura_moon_1797632587064.jpg';
import shadowAvatarImg from '../assets/images/avatar_shadow_anime_1797634297987.jpg';
import samuraiAvatarImg from '../assets/images/avatar_samurai_anime_1797634297190.jpg';
import galaxyAvatarImg from '../assets/images/avatar_galaxy_anime_1797634298566.jpg';
import sakuraAvatarImg from '../assets/images/avatar_sakura_anime_1797634298087.jpg';
import type {RarityTier} from '../types/anime';

export const POINTS_PER_WATCH_BLOCK = 50;
export const WATCH_SECONDS_PER_POINT_BLOCK = 300; // 5 menit
export const SPIN_COST = 100;
export const DUPLICATE_REFUND = 30;

export const STARTER_BANNER_ID = 'normal-slate';
export const STARTER_AVATAR_ID = 'av-normal-rookie';

export interface RarityMeta {
  tier: RarityTier;
  label: string;
  weight: number; // Percentage sum = 100
  badgeClass: string;
  bannerBorderClass: string;
  avatarRingClass: string;
  cardBorderClass: string;
  textClass: string;
  glowClass: string;
  accentHex: string;
}

export const RARITY_ORDER: RarityTier[] = ['Normal', 'Rare', 'Epic', 'Legend'];

export const RARITY_META: Record<RarityTier, RarityMeta> = {
  Normal: {
    tier: 'Normal',
    label: 'Normal',
    weight: 50,
    badgeClass: 'border-zinc-400/40 bg-zinc-800/80 text-zinc-200',
    bannerBorderClass: 'border-zinc-400/30',
    avatarRingClass: 'ring-2 ring-zinc-300/55 shadow-[0_0_18px_rgba(161,161,170,0.28)]',
    cardBorderClass: 'border-zinc-400/25',
    textClass: 'text-zinc-300',
    glowClass: 'bg-zinc-400/15',
    accentHex: '#A1A1AA',
  },
  Rare: {
    tier: 'Rare',
    label: 'Rare',
    weight: 30,
    badgeClass:
      'border-sky-400/60 bg-sky-500/25 text-sky-100 shadow-[0_0_14px_rgba(56,189,248,0.35)]',
    bannerBorderClass:
      'border-sky-400/50 shadow-[0_0_24px_-6px_rgba(56,189,248,0.45)]',
    avatarRingClass:
      'ring-[3px] ring-sky-400/85 shadow-[0_0_26px_rgba(56,189,248,0.6)]',
    cardBorderClass: 'border-sky-400/40',
    textClass: 'text-sky-300',
    glowClass: 'bg-sky-500/20',
    accentHex: '#38BDF8',
  },
  Epic: {
    tier: 'Epic',
    label: 'Epic',
    weight: 15,
    badgeClass:
      'border-violet-400/70 bg-violet-500/30 text-violet-100 shadow-[0_0_16px_rgba(168,85,247,0.48)]',
    bannerBorderClass:
      'border-violet-400/60 shadow-[0_0_28px_-6px_rgba(168,85,247,0.55)]',
    avatarRingClass: 'epic-ring-glow ring-[3px] ring-violet-400/95',
    cardBorderClass: 'border-violet-400/45',
    textClass: 'text-violet-300',
    glowClass: 'bg-violet-500/25',
    accentHex: '#A855F7',
  },
  Legend: {
    tier: 'Legend',
    label: 'Legendary',
    weight: 5,
    badgeClass:
      'border-amber-300/85 bg-gradient-to-r from-amber-500/85 via-orange-500/80 to-rose-500/80 text-white shadow-[0_0_18px_rgba(251,191,36,0.6)]',
    bannerBorderClass:
      'border-amber-300/70 shadow-[0_0_32px_-4px_rgba(251,191,36,0.55)]',
    avatarRingClass: 'legend-ring-glow ring-[3px] ring-amber-300',
    cardBorderClass: 'border-amber-300/55',
    textClass: 'text-amber-300',
    glowClass: 'bg-amber-400/25',
    accentHex: '#FBBF24',
  },
};

export interface GachaBannerItem {
  id: string;
  name: string;
  subtitle: string;
  rarity: RarityTier;
  imageSrc: string;
  filterClass: string;
  bgGradient: string;
  particleTheme: 'slate' | 'sakura' | 'ember' | 'galaxy' | 'shadow';
  motionClass: 'anime-banner-motion-a' | 'anime-banner-motion-b';
  starter?: boolean;
}

export interface GachaAvatarItem {
  id: string;
  name: string;
  subtitle: string;
  rarity: RarityTier;
  imageSrc: string;
  filterClass: string;
  starter?: boolean;
}

export const GACHA_BANNERS: GachaBannerItem[] = [
  {
    id: 'normal-slate',
    name: 'Shadow Dusk',
    subtitle: 'Senja bayangan tenang',
    rarity: 'Normal',
    imageSrc: shadowWarriorImg,
    filterClass: 'grayscale-[35%] brightness-90 contrast-105',
    bgGradient: 'from-[#18181f] via-[#101018] to-[#08080c]',
    particleTheme: 'slate',
    motionClass: 'anime-banner-motion-a',
    starter: true,
  },
  {
    id: 'normal-mist',
    name: 'Sakura Mist',
    subtitle: 'Kabut kelopak lembut',
    rarity: 'Normal',
    imageSrc: sakuraMoonImg,
    filterClass: 'saturate-[65%] brightness-90',
    bgGradient: 'from-[#1d1822] via-[#13111c] to-[#08080c]',
    particleTheme: 'slate',
    motionClass: 'anime-banner-motion-b',
  },
  {
    id: 'rare-azure',
    name: 'Azure Moon',
    subtitle: 'Bulan biru di atas kuil',
    rarity: 'Rare',
    imageSrc: sakuraMoonImg,
    filterClass: 'hue-rotate-[175deg] saturate-[125%] contrast-105',
    bgGradient: 'from-[#072038] via-[#0c1a30] to-[#07080f]',
    particleTheme: 'galaxy',
    motionClass: 'anime-banner-motion-b',
  },
  {
    id: 'rare-frost',
    name: 'Frost Ronin',
    subtitle: 'Hembusan angin salju biru',
    rarity: 'Rare',
    imageSrc: crimsonSamuraiImg,
    filterClass: 'hue-rotate-[190deg] saturate-[115%] brightness-105',
    bgGradient: 'from-[#082236] via-[#10192b] to-[#07080f]',
    particleTheme: 'galaxy',
    motionClass: 'anime-banner-motion-a',
  },
  {
    id: 'epic-monarch',
    name: 'Shadow Monarch',
    subtitle: 'Gerhana ungu pendekar bayangan',
    rarity: 'Epic',
    imageSrc: shadowWarriorImg,
    filterClass: 'saturate-[135%] contrast-110 brightness-105',
    bgGradient: 'from-[#220b3d] via-[#13113c] to-[#08080e]',
    particleTheme: 'shadow',
    motionClass: 'anime-banner-motion-a',
  },
  {
    id: 'epic-sakura',
    name: 'Sakura Eclipse',
    subtitle: 'Jembatan kuil & badai kelopak',
    rarity: 'Epic',
    imageSrc: sakuraMoonImg,
    filterClass: 'saturate-[140%] contrast-110',
    bgGradient: 'from-[#360c2d] via-[#1d0e36] to-[#08080f]',
    particleTheme: 'sakura',
    motionClass: 'anime-banner-motion-b',
  },
  {
    id: 'legend-crimson',
    name: 'Crimson Shogun',
    subtitle: 'Torii api & bara maple legendaris',
    rarity: 'Legend',
    imageSrc: crimsonSamuraiImg,
    filterClass: 'saturate-[145%] contrast-115 brightness-105',
    bgGradient: 'from-[#3b1207] via-[#4a1c06] to-[#0b0708]',
    particleTheme: 'ember',
    motionClass: 'anime-banner-motion-b',
  },
  {
    id: 'legend-galaxy',
    name: 'Galaxy Meteor',
    subtitle: 'Nebula kosmik & hujan bintang jatuh',
    rarity: 'Legend',
    imageSrc: cosmicNebulaImg,
    filterClass: 'saturate-[140%] contrast-112 brightness-108',
    bgGradient: 'from-[#07263d] via-[#26124d] to-[#090812]',
    particleTheme: 'galaxy',
    motionClass: 'anime-banner-motion-a',
  },
];

export const GACHA_AVATARS: GachaAvatarItem[] = [
  {
    id: 'av-normal-rookie',
    name: 'Rookie Shade',
    subtitle: 'Pendekar pemula',
    rarity: 'Normal',
    imageSrc: shadowAvatarImg,
    filterClass: 'grayscale-[40%] brightness-95',
    starter: true,
  },
  {
    id: 'av-normal-petal',
    name: 'Petal Wanderer',
    subtitle: 'Pengembara musim semi',
    rarity: 'Normal',
    imageSrc: sakuraAvatarImg,
    filterClass: 'saturate-[65%] brightness-95',
  },
  {
    id: 'av-rare-azure',
    name: 'Azure Blade',
    subtitle: 'Ksatria bulan biru',
    rarity: 'Rare',
    imageSrc: samuraiAvatarImg,
    filterClass: 'hue-rotate-[185deg] saturate-[125%] contrast-105',
  },
  {
    id: 'av-rare-frost',
    name: 'Frost Spirit',
    subtitle: 'Roh sakura es',
    rarity: 'Rare',
    imageSrc: sakuraAvatarImg,
    filterClass: 'hue-rotate-[175deg] saturate-[125%] brightness-105',
  },
  {
    id: 'av-epic-phantom',
    name: 'Phantom Lord',
    subtitle: 'Penguasa aura ungu',
    rarity: 'Epic',
    imageSrc: shadowAvatarImg,
    filterClass: 'saturate-[140%] contrast-112 brightness-105',
  },
  {
    id: 'av-epic-sakura',
    name: 'Blossom Empress',
    subtitle: 'Ratu kelopak malam',
    rarity: 'Epic',
    imageSrc: sakuraAvatarImg,
    filterClass: 'saturate-[140%] contrast-110',
  },
  {
    id: 'av-legend-shogun',
    name: 'Inferno Shogun',
    subtitle: 'Samurai bara abadi',
    rarity: 'Legend',
    imageSrc: samuraiAvatarImg,
    filterClass: 'saturate-[145%] contrast-115 brightness-106',
  },
  {
    id: 'av-legend-galaxy',
    name: 'Celestial Star',
    subtitle: 'Entitas bintang galaksi',
    rarity: 'Legend',
    imageSrc: galaxyAvatarImg,
    filterClass: 'saturate-[145%] contrast-115 brightness-108',
  },
];

// Map legacy preset IDs to their modern gacha equivalents
const LEGACY_BANNER_MAP: Record<string, string> = {
  'shadow-monarch': 'epic-monarch',
  'crimson-eclipse': 'legend-crimson',
  'cyber-prism': 'legend-galaxy',
  'sakura-drift': 'epic-sakura',
};

const LEGACY_AVATAR_MAP: Record<string, string> = {
  shadow: 'av-epic-phantom',
  samurai: 'av-legend-shogun',
  galaxy: 'av-legend-galaxy',
  sakura: 'av-epic-sakura',
};

export function normalizeBannerId(id?: string): string {
  if (!id) return STARTER_BANNER_ID;
  if (LEGACY_BANNER_MAP[id]) return LEGACY_BANNER_MAP[id];
  return id;
}

export function normalizeAvatarId(id?: string): string {
  if (!id) return STARTER_AVATAR_ID;
  if (LEGACY_AVATAR_MAP[id]) return LEGACY_AVATAR_MAP[id];
  return id;
}

export function getBannerItemById(id?: string): GachaBannerItem {
  const norm = normalizeBannerId(id);
  return GACHA_BANNERS.find((b) => b.id === norm) || GACHA_BANNERS[0];
}

export function getAvatarItemById(id?: string): GachaAvatarItem | undefined {
  if (!id) return undefined;
  const norm = normalizeAvatarId(id);
  return GACHA_AVATARS.find((a) => a.id === norm);
}

export function isValidRarity(value: unknown): value is RarityTier {
  return value === 'Normal' || value === 'Rare' || value === 'Epic' || value === 'Legend';
}

export function formatPointTimer(seconds: number): string {
  const clamped = Math.max(0, Math.min(WATCH_SECONDS_PER_POINT_BLOCK, Math.floor(seconds)));
  const mm = Math.floor(clamped / 60);
  const ss = clamped % 60;
  return `${mm}:${String(ss).padStart(2, '0')}`;
}

export interface GachaRollResult {
  kind: 'avatar' | 'banner';
  item: GachaAvatarItem | GachaBannerItem;
  rarity: RarityTier;
  isDuplicate: boolean;
  refund: number;
}

function rollRarity(): RarityTier {
  const r = Math.random() * 100;
  let acc = 0;
  for (const tier of RARITY_ORDER) {
    acc += RARITY_META[tier].weight;
    if (r < acc) return tier;
  }
  return 'Normal';
}

export function rollGachaItem(
  unlockedAvatars: string[],
  unlockedBanners: string[],
): GachaRollResult {
  const rarity = rollRarity();
  const kind: 'avatar' | 'banner' = Math.random() < 0.5 ? 'avatar' : 'banner';
  const pool =
    kind === 'avatar'
      ? GACHA_AVATARS.filter((a) => a.rarity === rarity)
      : GACHA_BANNERS.filter((b) => b.rarity === rarity);

  const picked = pool[Math.floor(Math.random() * pool.length)] || (
    kind === 'avatar' ? GACHA_AVATARS[0] : GACHA_BANNERS[0]
  );

  const ownedList = kind === 'avatar' ? unlockedAvatars : unlockedBanners;
  const isDuplicate = ownedList.includes(picked.id);

  return {
    kind,
    item: picked,
    rarity: picked.rarity,
    isDuplicate,
    refund: isDuplicate ? DUPLICATE_REFUND : 0,
  };
}
