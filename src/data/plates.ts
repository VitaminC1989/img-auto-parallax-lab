export interface PhotoPlate {
  id: string
  plateNumber: string
  titleZh: string
  titleJa: string
  titleEn: string
  location: string
  series: string
  aspectClass: string
  src: string
  srcDepth: string
  alt: string
  note: string
  recommendedStrength: number
  recommendedFocusDepth: number
  recommendedDefocus: number
  recommendedCutoff: number
  sandboxDisplayText: string
  sandboxRomanText: string
}

export const PHOTO_PLATES: readonly PhotoPlate[] = [
  {
    id: 'stray-dog',
    plateNumber: '图版 I',
    titleZh: '新宿夜犬',
    titleJa: '新宿の野良犬',
    titleEn: 'Stray Dog, Back Alley',
    location: '新宿歌舞伎町裏通り',
    series: '暗夜回眸',
    aspectClass: 'aspect-[3/4]',
    src: '/photos/plate-01-stray-dog.jpg',
    srcDepth: '/photos/plate-01-stray-dog.depth.png',
    alt: '新宿湿润夜巷前景中的流浪黑犬回头凝视镜头，背景是深邃幽暗的窄巷',
    note: '强闪光撕裂潮湿柏油路面的颗粒，前景犬身与幽深暗巷构成天然的前后景夹层。',
    recommendedStrength: 0.048,
    recommendedFocusDepth: 0.62,
    recommendedDefocus: 0.25,
    recommendedCutoff: 0.60,
    sandboxDisplayText: '新宿',
    sandboxRomanText: 'SHINJUKU',
  },
  {
    id: 'shinjuku-rain',
    plateNumber: '图版 II',
    titleZh: '雨夜十字路',
    titleJa: '雨の交差点',
    titleEn: 'Rain Crossing',
    location: '新宿东口横断步道',
    series: '颗粒与水雾',
    aspectClass: 'aspect-[16/9]',
    src: '/photos/plate-02-shinjuku-rain.jpg',
    srcDepth: '/photos/plate-02-shinjuku-rain.depth.png',
    alt: '午夜暴雨中的新宿路口，近景左侧撑透明雨伞的行人背影与远景流动的街灯人潮形成强烈纵深',
    note: '近景透明伞面上的雨滴、中景穿梭的剪影与远景湿滑路光，适合实时拉动光学焦平面。',
    recommendedStrength: 0.042,
    recommendedFocusDepth: 0.45,
    recommendedDefocus: 0.72,
    recommendedCutoff: 0.54,
    sandboxDisplayText: '雨夜',
    sandboxRomanText: 'RAIN',
  },
  {
    id: 'golden-gai',
    plateNumber: '图版 III',
    titleZh: '黄金街灯笼',
    titleJa: 'ゴールデン街の提灯',
    titleEn: 'Golden Gai Lantern',
    location: '新宿三丁目黄金街',
    series: '窄巷残影',
    aspectClass: 'aspect-[3/4]',
    src: '/photos/plate-03-golden-gai.jpg',
    srcDepth: '/photos/plate-03-golden-gai.depth.png',
    alt: '黄金街湿润石板窄巷夜色，前景右侧悬挂的破旧纸灯笼与铁管紧贴镜头，后方是昏暗幽长的酒馆小巷',
    note: '贴近镜头的纸灯笼与铸铁管道划开前景边缘，把视线拖拽进湿冷反光的窄巷深处。',
    recommendedStrength: 0.045,
    recommendedFocusDepth: 0.55,
    recommendedDefocus: 0.32,
    recommendedCutoff: 0.62,
    sandboxDisplayText: '黄金街',
    sandboxRomanText: 'GOLDEN GAI',
  },
  {
    id: 'shibuya-overpass',
    plateNumber: '图版 IV',
    titleZh: '涩谷天桥阶梯',
    titleJa: '渋谷歩道橋',
    titleEn: 'Shibuya Overpass',
    location: '涩谷高架步桥',
    series: '都市断面',
    aspectClass: 'aspect-[16/9]',
    src: '/photos/plate-04-shibuya-overpass.jpg',
    srcDepth: '/photos/plate-04-shibuya-overpass.depth.png',
    alt: '倾斜视角下的东京高架人行天桥阶梯，前景左下角金属扶手与水泥柱斜切画面，中景行人独自攀登，远景是高架交错的都市暮色',
    note: '斜切入画的粗砺水泥扶手、登阶的孤独背影与脚下立交桥网，清晰分出三层空间断面。',
    recommendedStrength: 0.052,
    recommendedFocusDepth: 0.52,
    recommendedDefocus: 0.28,
    recommendedCutoff: 0.42,
    sandboxDisplayText: '涩谷',
    sandboxRomanText: 'SHIBUYA',
  },
  {
    id: 'yokocho-cat',
    plateNumber: '图版 V',
    titleZh: '横丁野猫',
    titleJa: '横丁の猫',
    titleEn: 'Alley Cat on Crates',
    location: '下町后巷横丁',
    series: '街角凝视',
    aspectClass: 'aspect-[3/4]',
    src: '/photos/plate-05-yokocho-cat.jpg',
    srcDepth: '/photos/plate-05-yokocho-cat.depth.png',
    alt: '堆叠塑料箱上的流浪猫伏在前景左下角紧盯镜头，后方停满自行车的小巷与电线延伸向过曝天空',
    note: '塑料箱上的野猫占据近景左角，后方乱麻般的电线与过曝天空在视差移动中缓缓错位。',
    recommendedStrength: 0.044,
    recommendedFocusDepth: 0.60,
    recommendedDefocus: 0.26,
    recommendedCutoff: 0.56,
    sandboxDisplayText: '横丁',
    sandboxRomanText: 'YOKOCHO',
  },
  {
    id: 'midnight-taxi',
    plateNumber: '图版 VI',
    titleZh: '深夜计程车',
    titleJa: '深夜のタクシー',
    titleEn: 'Midnight Taxi',
    location: '靖国通商店街口',
    series: '暗夜回眸',
    aspectClass: 'aspect-[3/2]',
    src: '/photos/plate-06-midnight-taxi.jpg',
    srcDepth: '/photos/plate-06-midnight-taxi.depth.png',
    alt: '从沾满雨滴的玻璃门廊内部望向午夜街头，右前景是门框边缘，中景一辆旧式计程车穿过湿润柏油路，远景行人轮廓模糊',
    note: '门框玻璃上的水痕充当最近景框，将深夜街头的车灯光晕与行人剪影锁入深邃走廊。',
    recommendedStrength: 0.046,
    recommendedFocusDepth: 0.48,
    recommendedDefocus: 0.30,
    recommendedCutoff: 0.55,
    sandboxDisplayText: '深夜',
    sandboxRomanText: 'MIDNIGHT',
  },
]

export const FOLIO_PLATES = PHOTO_PLATES.slice(2)
export const DISSECTION_PLATE_IDS = ['stray-dog', 'shibuya-overpass', 'golden-gai'] as const
