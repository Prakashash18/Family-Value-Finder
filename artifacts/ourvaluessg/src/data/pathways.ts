// IMDA action pathways: Stop / Think / Check / Talk
// Used in TalkScreen guidance and any future pathway-detail views.

import type { Pathway } from "../types";

export const pathways: Pathway[] = [
  {
    id: "stop",
    label: "Stop",
    labelZh: "停",
    description: "Pause before reacting. Don't click, share, or reply until you've thought it through.",
    descriptionZh: "在反应之前先暂停。在仔细思考之前，不要点击、分享或回复。",
  },
  {
    id: "think",
    label: "Think",
    labelZh: "想",
    description: "Ask yourself: Is this real? Would a trusted adult approve of what I'm about to do?",
    descriptionZh: "问自己：这是真的吗？信任的大人会同意我即将要做的事吗？",
  },
  {
    id: "check",
    label: "Check",
    labelZh: "查",
    description: "Verify with a trusted source or ask a parent before taking any action.",
    descriptionZh: "在采取任何行动之前，向可信来源核实或询问家长。",
  },
  {
    id: "talk",
    label: "Talk",
    labelZh: "说",
    description: "Tell a trusted adult what happened. You won't get in trouble for asking for help.",
    descriptionZh: "告诉信任的大人发生了什么。寻求帮助不会让你有麻烦。",
  },
];
