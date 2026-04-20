// Minimal runtime i18n — detects device locale and returns a translation table.
// Keeps Bug Vision in EN/KO/JA without adding a heavy i18n dependency.

import { NativeModules, Platform } from 'react-native';

export type Locale = 'en' | 'ko' | 'ja';

function detectLocale(): Locale {
  let raw = 'en';
  if (Platform.OS === 'ios') {
    raw =
      NativeModules.SettingsManager?.settings?.AppleLocale ||
      NativeModules.SettingsManager?.settings?.AppleLanguages?.[0] ||
      'en';
  } else {
    raw = NativeModules.I18nManager?.localeIdentifier || 'en';
  }
  const lower = String(raw).toLowerCase();
  if (lower.startsWith('ko')) return 'ko';
  if (lower.startsWith('ja')) return 'ja';
  return 'en';
}

type Dict = Record<string, string>;

const en: Dict = {
  'app.name': 'Bug Vision',
  'app.tagline': 'See the world through an insect\'s eyes.',
  'permission.camera': 'Camera access is required to show how insects see.',
  'permission.openSettings': 'Open Settings',
  'permission.loadingCamera': 'Loading camera…',
  'permission.noCamera': 'No camera found on this device.',
  'ui.capture': 'Capture',
  'ui.share': 'Share',
  'ui.info': 'About this vision',
  'ui.close': 'Close',
  'ui.saved': 'Photo saved to your gallery',
  'mode.normal': 'Human',
  'mode.bee': 'Bee',
  'mode.fly': 'Fly',
  'mode.mosquito': 'Mosquito',
  'mode.cockroach': 'Cockroach',
  'mode.spider': 'Spider',
  'mode.butterfly': 'Butterfly',
  'mode.ant': 'Ant',
  'mode.beetle': 'Beetle',
  'mode.scorpion': 'Scorpion',
  'mode.grasshopper': 'Grasshopper',
  'info.normal': 'Your own vision — three color receptors (red, green, blue) and sharp central detail.',
  'info.bee': 'Bees see ultraviolet light (300–500 nm) but cannot see red. Hidden UV patterns on flowers guide them to nectar.',
  'info.fly': 'A fly has thousands of tiny lenses (ommatidia) forming a compound eye. Their image is coarse, but their motion detection is ~4× faster than ours.',
  'info.mosquito': 'Mosquitoes hunt by detecting body heat and exhaled CO₂. Warm-blooded targets glow in the thermal spectrum.',
  'info.cockroach': 'Cockroaches see well in near-darkness but in very low resolution. Their vision is tuned for any tiny movement.',
  'info.spider': 'Spiders have up to 8 simple eyes and are sensitive to ultraviolet and polarized light. Most see the world in low detail but detect the slightest motion across a wide field.',
  'info.butterfly': 'Some butterflies have up to 15 color photoreceptors — more than any other animal — letting them see ultra-saturated colors we can\'t imagine.',
  'info.ant': 'Ants navigate by smell and touch. Their eyes have few lenses — the world is a blurry, low-detail shape.',
  'info.beetle': 'Many beetles see ultraviolet and detect polarized sunlight patterns, helping them navigate even on overcast days.',
  'info.scorpion': 'Scorpions are nearly blind, but they fluoresce bright cyan-green under ultraviolet light — and so do many of their prey, lighting up their nighttime hunting ground.',
  'info.grasshopper': 'Grasshoppers have 5 eyes — two large compound eyes and three tiny simple ocelli on their forehead. They see green and ultraviolet light and have a near-panoramic view of their surroundings.',
};

const ko: Dict = {
  'app.name': '곤충의 눈',
  'app.tagline': '곤충의 눈으로 세상을 보세요.',
  'permission.camera': '곤충의 시야를 보여주려면 카메라 권한이 필요해요.',
  'permission.openSettings': '설정 열기',
  'permission.loadingCamera': '카메라를 불러오는 중…',
  'permission.noCamera': '이 기기에서 카메라를 찾지 못했어요.',
  'ui.capture': '촬영',
  'ui.share': '공유',
  'ui.info': '이 시야에 대해',
  'ui.close': '닫기',
  'ui.saved': '갤러리에 저장되었어요',
  'mode.normal': '사람',
  'mode.bee': '꿀벌',
  'mode.fly': '파리',
  'mode.mosquito': '모기',
  'mode.cockroach': '바퀴벌레',
  'mode.moth': '나방',
  'mode.butterfly': '나비',
  'mode.ant': '개미',
  'mode.beetle': '딱정벌레',
  'mode.aphid': '진딧물',
  'info.normal': '사람의 시각 — 빨강/초록/파랑 세 가지 색 수용체와 선명한 중심 시야를 가집니다.',
  'info.bee': '꿀벌은 자외선(300–500nm)을 볼 수 있지만 빨간색은 보지 못해요. 꽃잎의 숨겨진 UV 무늬를 따라 꿀을 찾습니다.',
  'info.fly': '파리는 수천 개의 작은 렌즈(낱눈)로 이루어진 겹눈을 가지고 있어요. 해상도는 낮지만 움직임을 사람보다 약 4배 빠르게 감지합니다.',
  'info.mosquito': '모기는 체온과 날숨의 이산화탄소로 사냥해요. 따뜻한 대상은 열화상처럼 빛나 보입니다.',
  'info.cockroach': '바퀴벌레는 거의 어둠 속에서도 잘 봅니다. 해상도는 아주 낮지만 작은 움직임에도 민감해요.',
  'info.moth': '나방은 밤에 나는 데 특화돼 있어요. 자외선과 약한 빛을 잘 감지해서 어두워진 꽃을 우리보다 잘 봅니다.',
  'info.butterfly': '일부 나비는 최대 15종류의 색 수용체를 가지고 있어요. 사람이 상상할 수 없는 초채도의 세계를 봅니다.',
  'info.ant': '개미는 주로 냄새와 촉각으로 길을 찾아요. 낱눈 수가 적어 세상은 흐릿한 형태로만 보입니다.',
  'info.beetle': '많은 딱정벌레는 자외선과 편광을 볼 수 있어 흐린 날에도 태양의 위치를 파악합니다.',
  'info.aphid': '진딧물은 거의 앞을 못 봅니다. 주로 녹색 빛만 감지해서 먹을 식물을 찾아가죠.',
};

const ja: Dict = {
  'app.name': '昆虫の視界',
  'app.tagline': '昆虫の眼で世界を見てみよう。',
  'permission.camera': '昆虫の視界を再現するにはカメラの権限が必要です。',
  'permission.openSettings': '設定を開く',
  'permission.loadingCamera': 'カメラを読み込み中…',
  'permission.noCamera': 'この端末でカメラが見つかりませんでした。',
  'ui.capture': '撮影',
  'ui.share': 'シェア',
  'ui.info': 'この視覚について',
  'ui.close': '閉じる',
  'ui.saved': 'ギャラリーに保存しました',
  'mode.normal': 'ヒト',
  'mode.bee': 'ミツバチ',
  'mode.fly': 'ハエ',
  'mode.mosquito': '蚊',
  'mode.cockroach': 'ゴキブリ',
  'mode.moth': '蛾',
  'mode.butterfly': '蝶',
  'mode.ant': 'アリ',
  'mode.beetle': '甲虫',
  'mode.aphid': 'アブラムシ',
  'info.normal': 'ヒトの視覚 — 赤・緑・青の3種類の色覚受容体と鋭い中心視を持ちます。',
  'info.bee': 'ミツバチは紫外線(300–500nm)を見ることができますが、赤は見えません。花に隠れたUV模様をたどって蜜を見つけます。',
  'info.fly': 'ハエは数千の小さなレンズ(個眼)からなる複眼を持ちます。解像度は粗いですが、動体視力は人の約4倍です。',
  'info.mosquito': '蚊は体温と呼気のCO₂で獲物を探します。温かい対象はサーモグラフィーのように浮かび上がります。',
  'info.cockroach': 'ゴキブリは真っ暗に近い環境でもよく見えます。解像度は低いですが、わずかな動きにも敏感です。',
  'info.moth': '蛾は夜行性に進化し、紫外線と微光に強い眼を持ちます。夕暮れの花も人よりよく見えます。',
  'info.butterfly': '一部の蝶は最大15種類もの色覚受容体を持ち、ヒトには想像できない超高彩度の世界を見ています。',
  'info.ant': 'アリは主ににおいと触覚で移動します。個眼が少ないため、世界はぼんやりした形にしか見えません。',
  'info.beetle': '多くの甲虫は紫外線と偏光を見ることができ、曇りの日でも太陽の位置を把握できます。',
  'info.aphid': 'アブラムシはほとんど目が見えません。緑色の光だけを感じ取り、エサの植物を見つけます。',
};

const tables: Record<Locale, Dict> = { en, ko, ja };

let current: Locale = detectLocale();

export function getLocale(): Locale {
  return current;
}

export function setLocale(loc: Locale): void {
  current = loc;
}

export function t(key: string): string {
  return tables[current][key] ?? tables.en[key] ?? key;
}
