export const forecastUrl = "https://www.jma.go.jp/bosai/forecast/#area_type=offices&area_code=130000";
export const tideUrl = "https://www.data.jma.go.jp/kaiyou/db/tide/suisan/index.php";
export const waveUrl = "https://www.data.jma.go.jp/waveinf/tile/jp/";
export const officialWeather: Record<string, { forecast: string; region: string; tideTitle: string; waveTitle: string; note: string }> = {
  "ja": {
    "forecast": "気象庁の東京都の天気予報",
    "region": "お台場は「東京地方」の予報をご確認ください。",
    "tideTitle": "気象庁の潮位表",
    "waveTitle": "気象庁の波浪実況・予想図",
    "note": "当サイトは気象・潮位データを自動取得しません。これらのリンクは気象庁のサイトを開きます。"
  },
  "en": {
    "forecast": "Japan Meteorological Agency forecast for Tokyo",
    "region": "Select the Tokyo area forecast for Odaiba.",
    "tideTitle": "Japan Meteorological Agency tide tables",
    "waveTitle": "Japan Meteorological Agency wave maps",
    "note": "This site does not retrieve weather or tide data automatically. These links open the Japan Meteorological Agency website."
  },
  "zh": {
    "forecast": "日本气象厅东京都天气预报",
    "region": "台场请查看东京地方的预报。",
    "tideTitle": "日本气象厅潮位表",
    "waveTitle": "日本气象厅海浪实况与预报图",
    "note": "本站不会自动获取天气或潮位数据。这些链接会打开日本气象厅网站。"
  },
  "ko": {
    "forecast": "일본 기상청 도쿄도 예보",
    "region": "오다이바는 도쿄 지방 예보를 확인하세요.",
    "tideTitle": "일본 기상청 조위표",
    "waveTitle": "일본 기상청 파랑 실황·예상도",
    "note": "이 사이트는 기상이나 조위 데이터를 자동으로 가져오지 않습니다. 링크는 일본 기상청 웹사이트로 연결됩니다."
  },
  "de": {
    "forecast": "Wettervorhersage für Tokio der japanischen Wetterbehörde",
    "region": "Für Odaiba gilt die Vorhersage für das Gebiet Tokio.",
    "tideTitle": "Gezeitentabellen der japanischen Wetterbehörde",
    "waveTitle": "Wellenkarten der japanischen Wetterbehörde",
    "note": "Diese Website ruft Wetter- und Gezeitendaten nicht automatisch ab. Die Links öffnen die Website der japanischen Wetterbehörde."
  },
  "nl": {
    "forecast": "Weersverwachting voor Tokio van de Japanse weerdienst",
    "region": "Bekijk voor Odaiba de verwachting voor de regio Tokio.",
    "tideTitle": "Getijdentabellen van de Japanse weerdienst",
    "waveTitle": "Golfkaarten van de Japanse weerdienst",
    "note": "Deze website haalt geen weer- of getijdengegevens automatisch op. De links openen de website van de Japanse weerdienst."
  },
  "it": {
    "forecast": "Previsioni per Tokyo dell’agenzia meteorologica giapponese",
    "region": "Per Odaiba, consulta le previsioni dell’area di Tokyo.",
    "tideTitle": "Tavole di marea dell’agenzia meteorologica giapponese",
    "waveTitle": "Mappe delle onde dell’agenzia meteorologica giapponese",
    "note": "Questo sito non recupera automaticamente dati meteorologici o di marea. I link aprono il sito dell’agenzia meteorologica giapponese."
  }
};

export type WeatherCategory =
  | 'clear'
  | 'partly'
  | 'cloudy'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'showers'
  | 'snow'
  | 'thunder';

export interface CurrentWeather {
  /** 当地时刻（ISO，含时区偏移） */
  time: string;
  temperature: number;
  apparent: number;
  humidity: number;
  precipitation: number;
  /** 当前小时降水概率（%） */
  precipProb: number;
  windSpeed: number;
  windGust: number;
  /** 蒲福风级（0–12） */
  windForce: number;
  uv: number;
  /** 能见度（米） */
  visibility: number | null;
  code: number;
  category: WeatherCategory;
  isDay: boolean;
}

export interface HourlyWeather {
  time: string;
  code: number;
  category: WeatherCategory;
  temp: number;
  precipProb: number;
  precip: number;
  windSpeed: number;
  windGust: number;
  uv: number;
  /** 能见度（米） */
  visibility: number | null;
  isDay: boolean;
}

export interface DailyWeather {
  date: string;
  code: number;
  category: WeatherCategory;
  tMax: number;
  tMin: number;
  appMax: number;
  appMin: number;
  precipProb: number;
  precipSum: number;
  windMax: number;
  gustMax: number;
  uvMax: number;
  sunrise: string;
  sunset: string;
}

export interface TideMark {
  time: string;
  height: number;
}

/** 单次满潮／干潮事件 */
export interface TideEvent extends TideMark {
  type: 'high' | 'low';
}

/** 潮位变化趋势 */
export type TideTrend = 'rising' | 'falling' | 'steady';

export interface MarineData {
  waveHeight: number | null;
  wavePeriod: number | null;
  waveMax: number | null;
  seaTemp: number | null;
  seaLevelNow: number | null;
  nextHigh: TideMark | null;
  nextLow: TideMark | null;
  /** 当前潮位趋势（涨／退／平） */
  trend: TideTrend;
  /** 预报时段内全部满潮／干潮事件（按时间升序） */
  events: TideEvent[];
  /** 未来约 48 小时潮位曲线（米，相对平均海面） */
  seaLevelSeries: TideMark[];
  /** 曲线可用的潮位区间（米） */
  range: { min: number; max: number } | null;
}

export interface AirData {
  aqi: number | null;
  pm25: number | null;
  pm10: number | null;
}

export interface WeatherData {
  current: CurrentWeather;
  hourly: HourlyWeather[];
  daily: DailyWeather[];
  /** 海边场景数据；数据不可用时为 null */
  marine: MarineData | null;
  /** 空气质量；数据不可用时为 null */
  air: AirData | null;
  /** 数据抓取时间（ISO 字符串，UTC） */
  fetchedAt: string;
  latitude: number;
  longitude: number;
}

/** WMO 天气代码 → 归并后的天气类别（用于取图标与本地化文案） */
export function categoryFromCode(code: number): WeatherCategory {
  if (code === 0) return 'clear';
  if (code === 1 || code === 2) return 'partly';
  if (code === 3) return 'cloudy';
  if (code === 45 || code === 48) return 'fog';
  if (code >= 51 && code <= 57) return 'drizzle';
  if (code >= 61 && code <= 67) return 'rain';
  if (code >= 71 && code <= 77) return 'snow';
  if (code >= 80 && code <= 82) return 'showers';
  if (code === 85 || code === 86) return 'snow';
  if (code >= 95) return 'thunder';
  return 'cloudy';
}

/** 天气类别 → 图标（夜间晴天改用月亮） */
export function iconFromCategory(category: WeatherCategory, isDay = true): string {
  switch (category) {
    case 'clear':
      return isDay ? '☀️' : '🌙';
    case 'partly':
      return isDay ? '🌤️' : '☁️';
    case 'cloudy':
      return '☁️';
    case 'fog':
      return '🌫️';
    case 'drizzle':
      return '🌦️';
    case 'rain':
      return '🌧️';
    case 'showers':
      return '🌧️';
    case 'snow':
      return '❄️';
    case 'thunder':
      return '⛈️';
    default:
      return '🌤️';
  }
}

/**
 * 风速（m/s）→ 蒲福风级（0–12）
 * 游客更习惯“几级风”，因此界面同时给出 m/s 与风级。
 */
export function beaufortFromMs(ms: number): number {
  const v = Number(ms);
  if (!Number.isFinite(v) || v < 0.3) return 0;
  const scale = [0.3, 1.6, 3.4, 5.5, 8.0, 10.8, 13.9, 17.2, 20.8, 24.5, 28.5, 32.7];
  let force = 0;
  for (let i = 0; i < scale.length; i += 1) {
    if (v >= scale[i]) force = i + 1;
  }
  return Math.min(force, 12);
}

/** 蒲福风级 → 中文/日文 风级数字（界面统一用数字 + 单位文案） */
