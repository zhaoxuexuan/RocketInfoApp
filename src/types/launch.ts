// 火箭发射数据类型定义

export interface LaunchStatus {
  id: number;
  name: string;
  abbrev: string;
  description: string;
}

export interface LaunchServiceProvider {
  id: number;
  url: string;
  name: string;
  type: string; // "Government" | "Commercial" | "Private" 等
}

export interface RocketConfiguration {
  id: number;
  url: string;
  name: string;
  family: string;
  full_name: string;
  variant: string;
}

export interface Rocket {
  id: number;
  configuration: RocketConfiguration;
}

export interface Orbit {
  id: number;
  name: string;
  abbrev: string;
}

export interface Mission {
  id: number;
  name: string;
  description: string;
  launch_designator: string | null;
  type: string;
  orbit: Orbit;
  agencies: any[];
  info_urls: string[];
  vid_urls: string[];
}

export interface Location {
  id: number;
  url: string;
  name: string;
  country_code: string;
  description: string;
  map_image: string;
  timezone_name: string;
  total_launch_count: number;
  total_landing_count: number;
}

export interface Pad {
  id: number;
  url: string;
  agency_id: number | null;
  name: string;
  description: string | null;
  info_url: string | null;
  wiki_url: string;
  map_url: string;
  latitude: string;
  longitude: string;
  location: Location;
  country_code: string;
  map_image: string;
  total_launch_count: number;
  orbital_launch_attempt_count: number;
}

export interface Launch {
  id: string;
  url: string;
  slug: string;
  name: string;
  status: LaunchStatus;
  last_updated: string;
  net: string; // 发射时间 (ISO 8601)
  window_end: string;
  window_start: string;
  net_precision: any;
  probability: number | null;
  weather_concerns: string | null;
  holdreason: string;
  failreason: string | null;
  hashtag: string | null;
  launch_service_provider: LaunchServiceProvider;
  rocket: Rocket;
  mission: Mission;
  pad: Pad;
  webcast_live: boolean;
  image: string | null;
  infographic: string | null;
  program: any[];
  orbital_launch_attempt_count: number;
  location_launch_attempt_count: number;
  pad_launch_attempt_count: number;
  agency_launch_attempt_count: number;
  orbital_launch_attempt_count_year: number;
  location_launch_attempt_count_year: number;
  pad_launch_attempt_count_year: number;
  agency_launch_attempt_count_year: number;
  type: string;
}

export interface LaunchResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Launch[];
}

// 筛选条件类型
export interface FilterOptions {
  country: string | null;
  company: string | null;
  isCommercial: boolean | null;
  timeRange: TimeRange;
  year: number | null;
}

export type TimeRange = 
  | 'all' 
  | 'upcoming' 
  | 'past_month' 
  | 'past_year' 
  | 'custom' 
  | '2026' 
  | '2025' 
  | '2024' 
  | '2023' 
  | '2022' 
  | '2021' 
  | '2020' 
  | '2019' 
  | '2018' 
  | '2017' 
  | '2016' 
  | '2015' 
  | '2014' 
  | '2013' 
  | '2012' 
  | '2011' 
  | '2010' 
  | '2009' 
  | '2008' 
  | '2007' 
  | '2006';

// 国家代码映射
export const countryCodeMap: Record<string, string> = {
  'USA': '美国',
  'CHN': '中国',
  'RUS': '俄罗斯',
  'KAZ': '哈萨克斯坦',
  'FRA': '法国',
  'GUF': '法属圭亚那',
  'IND': '印度',
  'JPN': '日本',
  'KOR': '韩国',
  'ISR': '以色列',
  'IRN': '伊朗',
  'PRK': '朝鲜',
  'NZL': '新西兰',
  'GBR': '英国',
  'BRA': '巴西',
  'KEN': '肯尼亚',
  'AUS': '澳大利亚',
  'ITA': '意大利',
  'ESP': '西班牙',
  'DEU': '德国',
  'CAN': '加拿大',
  'SWE': '瑞典',
  'NOR': '挪威',
  'UKR': '乌克兰',
  'UNK': '未知',
};

// 企业名称映射
export const companyNameMap: Record<string, string> = {
  'SpaceX': 'SpaceX',
  'CASC': '中国航天科技集团',
  'China Aerospace Science and Technology Corporation': '中国航天科技集团',
  'Roscosmos': '俄罗斯航天国家集团',
  'NASA': 'NASA',
  'ULA': '联合发射联盟',
  'United Launch Alliance': '联合发射联盟',
  'Arianespace': '阿丽亚娜航天',
  'ISRO': '印度空间研究组织',
  'Indian Space Research Organisation': '印度空间研究组织',
  'JAXA': '日本宇宙航空研究开发机构',
  'Rocket Lab': '火箭实验室',
  'Northrop Grumman': '诺斯罗普·格鲁曼',
  'Blue Origin': '蓝色起源',
  'Virgin Galactic': '维珍银河',
  'Virgin Orbit': '维珍轨道',
  'Relativity Space': '相对论空间',
  'Firefly Aerospace': '萤火虫航天',
  'Astra': '阿斯特拉',
  'ABL Space Systems': 'ABL空间系统',
  'i-Space': '星际荣耀',
  'Galactic Energy': '星河动力',
  'LandSpace': '蓝箭航天',
  'Deep Blue Aerospace': '深蓝航天',
  'CAS Space': '中科宇航',
  'ExPace': '航天科工火箭',
  'OneSpace': '零壹空间',
  'Link Space': '翎客航天',
  'Space Pioneer': '天兵科技',
  'HyImpulse': '海因脉冲',
  'Isar Aerospace': '伊萨尔航天',
  'PLD Space': 'PLD空间',
  'Mitsubishi Heavy Industries': '三菱重工',
  'Khrunichev State Research and Production Space Center': '赫鲁尼切夫国家航天研制中心',
  'Progress Rocket Space Centre': '进步火箭航天中心',
  'Energia': '能源火箭航天集团',
  'KARI': '韩国航空宇宙研究院',
  'IAI': '以色列航空工业',
  'Eurockot Launch Services': '欧罗科发射服务',
  'Sea Launch': '海上发射',
  'Starsem': '星际航天',
  'Antrix Corporation': '安特里克斯公司',
  'NewSpace India Limited': '新印度空间有限公司',
  'Space One': '太空一号',
  'Axiom Space': '公理太空',
  'Sierra Space': '塞拉空间',
  'Boeing': '波音',
  'Lockheed Martin': '洛克希德·马丁',
  'North American Aviation': '北美航空',
  'Douglas Aircraft Company': '道格拉斯飞机公司',
  'Martin Marietta': '马丁·玛丽埃塔',
  'General Dynamics': '通用动力',
  'Convair': '康维尔',
  'Thiokol': '塞奥科尔',
  'ATK': 'ATK公司',
  'Orbital Sciences Corporation': '轨道科学公司',
  'Pegasus': '飞马座',
  'Stratolaunch': '平流层发射',
  'SpinLaunch': '旋转发射',
  'Space Perspective': '太空视角',
  'World View': '世界观',
  'Zero 2 Infinity': '零到无限',
  'Bloostar': '布卢斯塔',
  'PLDSpace': 'PLD空间',
  'Latitude': '纬度',
  'RFA': '火箭工厂奥格斯堡',
  'The Launch Company': '发射公司',
  'Phantom Space': '幻影空间',
  'Vaya Space': '瓦亚空间',
  'SpaceRyde': '太空骑乘',
  'Reaction Dynamics': '反应动力',
  'Leo Aerospace': '狮子座航天',
  'Equatorial Space Industries': '赤道空间工业',
  'Interstellar Technologies': '星际科技',
  'Space Fleet': '太空舰队',
  'Gilmour Space Technologies': '吉尔莫空间技术',
  'ATSpace': 'AT空间',
  'Southern Launch': '南方发射',
  'Perigee Aerospace': '近地点航天',
  'Lunar Outpost': '月球前哨',
  'OrbitBeyond': '轨道之外',
  'Astrobotic': '天体机器人',
  'Intuitive Machines': '直觉机器',
  'Masten Space Systems': '马斯滕空间系统',
  'Moon Express': '月球快车',
  'ispace': 'ispace',
  'PTScientists': 'PT科学家',
  'TeamIndus': '印度团队',
  'Planetary Resources': '行星资源',
  'Deep Space Industries': '深空工业',
  'Aten Engineering': '阿滕工程',
  'TransAstra': '跨星',
  'Made In Space': '太空制造',
  'Nanoracks': '纳米架',
  'Space Tango': '太空探戈',
  'Techshot': '科技射击',
  'FOMS': 'FOMS',
  'Archinaut': '阿奇诺特',
  'Orbital Outfitters': '轨道装备商',
  'Final Frontier Design': '最终前沿设计',
  'Space Adventures': '太空冒险',
  'XCOR Aerospace': 'XCOR航天',
  'Masten Space': '马斯滕空间',
  'Armadillo Aerospace': '犰狳航天',
  'Bigelow Aerospace': '毕格罗航天',
  'Sierra Nevada Corporation': '塞拉内华达公司',
  'Exos Aerospace': 'Exos航天',
  'Citizen Astronaut': '公民宇航员',
  'Inspiration4': '灵感4',
  'DearMoon': '亲爱的月球',
  'Polaris Program': '北极星计划',
  'Fram2': 'Fram2',
};

// 火箭图片映射 (GitHub仓库中的图片)
export const rocketImageMap: Record<string, string> = {
  'Falcon 9': 'Falcon_9_Block_5.png',
  'Falcon 9 Block 5': 'Falcon_9_Block_5.png',
  'Falcon Heavy': 'Falcon_9_Block_5.png',
  'Falcon 9 Crew': 'Falcon_9_Block_5_Crew.png',
  'Starship': 'Starship_Block_2.png',
  'Long March 2C': 'Long_March_2C.png',
  'Long March 2D': 'Long_March_2D.png',
  'Long March 2F': 'Long_March_2FG.png',
  'Long March 2FG': 'Long_March_2FG.png',
  'Long March 3B': 'Long_March_3BE.png',
  'Long March 3BE': 'Long_March_3BE.png',
  'Long March 3C': 'Long_March_3BE.png',
  'Long March 4B': 'Long_March_4B.png',
  'Long March 4C': 'Long_March_4C.png',
  'Long March 5': 'Long_March_5.png',
  'Long March 6': 'Long_March_6.png',
  'Long March 6A': 'Long_March_6A.png',
  'Long March 7': 'Long_March_7.png',
  'Long March 7A': 'Long_March_7A.png',
  'Long March 8': 'Long_March_8.png',
  'Long March 8A': 'Long_March_8A.png',
  'Long March 11': 'Long_March_11.png',
  'Long March 12': 'Long_March_12.png',
  'Long March 12A': 'Long_March_12a.png',
  'Ceres-1': 'Ceres-1.png',
  'Ceres-1S': 'Ceres-1S.png',
  'Ceres-2': 'Ceres-2.png',
  'Zhuque-2': 'Zhuque-2E.png',
  'Zhuque-2E': 'Zhuque-2E.png',
  'Zhuque-3': 'Zhuque-3.png',
  'Gravity-1': 'Gravity-1.png',
  'Hyperbola-1': 'Hyperbola-1.png',
  'Smart Dragon 3': 'Smart_Dragon_3.png',
  'Kuaizhou-1A': 'Kuaizhou-1A.png',
  'Kuaizhou 11': 'Kuaizhou_11.png',
  'Electron': 'Electron.png',
  'Firefly Alpha': 'Firefly_Alpha.png',
  'New Glenn': 'New_Glenn.png',
  'Vulcan': 'Vulcan_VC4S.png',
  'Vulcan VC4S': 'Vulcan_VC4S.png',
  'Atlas V': 'Atlas_V_551.png',
  'Atlas V 551': 'Atlas_V_551.png',
  'Delta IV': 'Atlas_V_551.png',
  'Ariane 6': 'Ariane_62.png',
  'Ariane 62': 'Ariane_62.png',
  'Ariane 64': 'Ariane_62.png',
  'Vega': 'Vega-C.png',
  'Vega-C': 'Vega-C.png',
  'Soyuz 2.1a': 'Soyuz_2.1a.png',
  'Soyuz 2.1b': 'Soyuz_2.1b.png',
  'Soyuz 2.1b Fregat': 'Soyuz_2.1b_Fregat.png',
  'Soyuz 2.1b Fregat-M': 'Soyuz_2.1b_Fregat-M.png',
  'Soyuz 2.1v': 'Soyuz_2.1v_Volga.png',
  'Soyuz 2.1v Volga': 'Soyuz_2.1v_Volga.png',
  'Angara 1.2': 'Angara_1.2.png',
  'Angara A5': 'Angara_A5.png',
  'Proton': 'Angara_A5.png',
  'Proton-M': 'Angara_A5.png',
  'PSLV': 'PSLV-DL.png',
  'PSLV-DL': 'PSLV-DL.png',
  'PSLV-XL': 'PSLV_XL.png',
  'GSLV Mk II': 'GSLV_Mk._II.png',
  'GSLV Mk III': 'Launch_Vehicle_Mark-3_(GSLV_Mk_III).png',
  'LVM3': 'Launch_Vehicle_Mark-3_(GSLV_Mk_III).png',
  'H-IIA': 'H-IIA_202.png',
  'H-IIA 202': 'H-IIA_202.png',
  'H3': 'H3-22.png',
  'H3-22': 'H3-22.png',
  'H3-24': 'H3-24.png',
  'Spectrum': 'Spectrum.png',
  'Eris': 'Eris_Block_1.png',
  'Eris Block 1': 'Eris_Block_1.png',
  'HANBIT-Nano': 'HANBIT-Nano.png',
  'Kinetica 1': 'Kinetica_1.png',
  'KSLV-2': 'KSLV-2_Nuri.png',
  'Nuri': 'KSLV-2_Nuri.png',
  'Shavit-2': 'Shavit-2.png',
  'Minotaur IV': 'Minotaur_IV.png',
};

// GitHub图片基础URL
export const ROCKET_IMAGE_BASE_URL = 'https://raw.githubusercontent.com/zhaoxuexuan/RocketImages/main/';
