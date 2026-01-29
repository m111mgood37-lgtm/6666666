
import { StoryLine, PetInfo, RebirthIdentity } from './types';

export const PET_OPTIONS: PetInfo[] = [
  { id: 'rabbit', name: '灰灰', type: 'rabbit', icon: '🐰' },
  { id: 'cat', name: '橘橘', type: 'cat', icon: '🐱' },
  { id: 'dog', name: '乐乐', type: 'dog', icon: '🐶' },
  { id: 'hamster', name: '圆圆', type: 'hamster', icon: '🐹' },
];

export const REBIRTH_IDENTITIES: RebirthIdentity[] = [
  { 
    virtual: '谈判专家', 
    real: '职场打工人/租客', 
    description: '轻松拿捏房东/老板，租房职场不再吃亏！', 
    icon: '💼' 
  },
  { 
    virtual: '情商大师', 
    real: '社控/社交小白', 
    description: '化解社交尴尬，催债和好都不怕！', 
    icon: '✨' 
  },
  { 
    virtual: '规划大神', 
    real: '迷茫青年/月光族', 
    description: '搞定现实烦恼，存钱做事超有条理！', 
    icon: '📊' 
  },
];

export const MASCOT_GREETINGS = [
  "哈喽～我是你的存钱小管家吖！欢迎来到《又没钱了》，今天也要一起存钱搞事情～",
  "欢迎回来！今天想选许愿薅好运、云养萌宠，还是减肥存钱、重生破局？",
  "终于等到你！在这里存钱不枯燥，许愿、养宠、减肥、重生，边玩边攒钱，冲鸭！"
];

// Content structures for each storyline
export const STORY_CONTENT = {
  [StoryLine.WISH]: {
    title: '许愿这块',
    subtitle: '赛博算命 · 概率博弈',
    icon: '🔮',
    description: '将日常小愿望转化为概率，每笔许愿金都能大幅提升成功率！',
    bargainLabel: '血赚！捡到便宜了！'
  },
  [StoryLine.PET]: {
    title: '萌宠成长计划',
    subtitle: '真实渴望 · 云养陪伴',
    icon: '🐾',
    description: '守护流浪小生命，记录每一天的成长瞬间。',
  },
  [StoryLine.WEIGHT_LOSS]: {
    title: '省钱减肥超人',
    subtitle: '21天挑战 · 目标导向',
    icon: '🥗',
    description: '拒绝高热量诱惑，存下每一笔省掉的奶茶钱。',
  },
  [StoryLine.REBIRTH]: {
    title: '重生改写人生',
    subtitle: '虚拟身份 · 降维破局',
    icon: '🎭',
    description: '赋予虚拟“牛X身份”，降维打击现实所有烦恼。',
  }
};
