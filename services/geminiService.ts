
/**
 * [Gemini剧情生成接口]
 * 
 * 此模块预留用于后续对接 Google Gemini API。
 * 
 * 接口调用逻辑：
 * 1. 触发时机：当用户进入新的一天或刷新剧情时。
 * 2. 请求参数：
 *    - model: 'gemini-3-flash-preview'
 *    - systemInstruction: '你是一个富有幽默感的虚拟储蓄游戏文案策划...'
 *    - prompt: '根据用户选择的主线{storyLine}和当前进度第{day}天，生成3-5个储蓄选项...'
 * 3. 返回格式建议 (JSON)：
 *    {
 *      "dailyScenario": "剧情描述文字",
 *      "options": [
 *        {"id": "op1", "text": "选项文字", "amount": 15, "feedback": "成功后的正向反馈"},
 *        ...
 *      ]
 *    }
 */

import { GoogleGenAI } from "@google/genai";
import { StoryLine, DailyOption } from "../types";

// 暂时使用本地 Mock 数据生成逻辑，直到 API Key 配置完成
export async function fetchDailyContent(storyLine: StoryLine, day: number, extraInfo?: any) {
  // 此处为对接 API 的位置
  // console.log("Calling Gemini API for Day", day, "of", storyLine);
  
  // 目前根据主线逻辑返回硬编码数据
  const mockScenarios: Record<StoryLine, string> = {
    [StoryLine.WISH]: "今天天气不错，总觉得会有好事发生，适合给自己的运气加点码。",
    [StoryLine.PET]: `${extraInfo?.petName || '宠物'}一直盯着你，似乎想让你陪它玩一会儿。`,
    [StoryLine.WEIGHT_LOSS]: "路过一家甜品店，橱窗里的奶油蛋糕散发着迷人的罪恶香气。",
    [StoryLine.REBIRTH]: "遇到一个蛮不讲理的房东/老板，正准备对你提出过分要求。"
  };

  const options: DailyOption[] = [];
  
  if (storyLine === StoryLine.WISH) {
    options.push(
      { id: 'w1', text: '投入5元许愿金，好运成功率+10%', amount: 5, feedback: '这波稳赚，感觉好运在招手！' },
      { id: 'w2', text: '存入15元诚意金，成功率直接飙升至60%', amount: 15, feedback: '血赚局！薅到好运加成，捡到便宜了！' },
      { id: 'w3', text: '梭哈30元锦鲤金，必胜信念加满', amount: 30, feedback: '万中无一的运气，这次真的捡到宝了！' }
    );
  } else if (storyLine === StoryLine.PET) {
    const petName = extraInfo?.petName || '宠物';
    options.push(
      { id: 'p1', text: `给${petName}买一份营养午餐`, amount: 20, feedback: `${petName}开心地吃了起来，甚至对你摇了摇尾巴。` },
      { id: 'p2', text: `为${petName}准备换季垫料`, amount: 15, feedback: `${petName}在新窝里打了个滚，软萌指数爆表！` },
      { id: 'p3', text: `添置一个它心仪已久的玩具`, amount: 25, feedback: `${petName}叼着玩具蹦蹦跳跳，这是属于你们的幸福时刻。` }
    );
  } else if (storyLine === StoryLine.WEIGHT_LOSS) {
    options.push(
      { id: 'l1', text: '忍住没买奶茶，省下并存入', amount: 18, feedback: '热量-500kcal，存款+18元，双倍快乐！' },
      { id: 'l2', text: '选择自制沙拉替代外卖大餐', amount: 35, feedback: '身体变轻盈了，钱包变厚了，真香。' },
      { id: 'l3', text: '提前一站下车走回家，省下路费', amount: 2, feedback: '积少成多，自律的你最美。' }
    );
  } else {
    const identity = extraInfo?.identity || '专家';
    options.push(
      { id: 'r1', text: `作为${identity}，解锁一套专业话术方案`, amount: 10, feedback: '对方瞬间哑口无言，降维打击的感觉太爽了！' },
      { id: 'r2', text: '存入20元，获取对方核心弱点情报', amount: 20, feedback: '掌握主动权，你现在是这里的掌控者。' },
      { id: 'r3', text: '支付5元，使用重生特权化解小尴尬', amount: 5, feedback: '优雅转身，这就是大神的处事哲学。' }
    );
  }

  return {
    scenario: mockScenarios[storyLine],
    options
  };
}
