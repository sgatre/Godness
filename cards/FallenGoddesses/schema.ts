export const Schema = z.object({
  世界: z.object({
    当前时间: z.string().prefault('第1日 夜'),
    当前地点: z.string().prefault('宇宙视界边缘'),
    主线阶段: z.enum(['寻找残魂', '对抗魔神', '唤醒莉莉丝', '死神降临']).prefault('寻找残魂'),
    团灭次数: z.coerce.number().transform(v => _.clamp(v, 0, 999)).prefault(0),
    死神倒计时: z.coerce.number().transform(v => _.clamp(v, 0, 7)).prefault(7)
  }),
  主角: z.object({
    神核同步率: z.coerce.number().transform(v => _.clamp(v, 0, 100)).prefault(15),
    当前目标: z.string().prefault('寻找四女神残魂'),
    持有线索: z.record(z.string(), z.string()).prefault({})
  }),
  当前场景: z.object({
    敌对势力: z.string().prefault('死神残响'),
    危险标签: z.record(z.string(), z.string()).prefault({}),
    公开程度: z.string().prefault('无人见证')
  }),
  女神: z.object({
    莉莉丝: z.object({
      状态: z.string().prefault('神核残响'),
      神核灯: z.enum(['白', '黄', '红', '粉', '紫']).prefault('黄'),
      信任: z.coerce.number().transform(v => _.clamp(v, 0, 100)).prefault(20),
      崩溃度: z.coerce.number().transform(v => _.clamp(v, 0, 100)).prefault(65),
      可处刑状态: z.coerce.boolean().prefault(false)
    }),
    岚: z.object({
      状态: z.string().prefault('未会合'),
      神核灯: z.enum(['白', '黄', '红', '粉', '紫']).prefault('白'),
      信任: z.coerce.number().transform(v => _.clamp(v, 0, 100)).prefault(0),
      崩溃度: z.coerce.number().transform(v => _.clamp(v, 0, 100)).prefault(0),
      可处刑状态: z.coerce.boolean().prefault(false)
    }),
    樱: z.object({
      状态: z.string().prefault('未会合'),
      神核灯: z.enum(['白', '黄', '红', '粉', '紫']).prefault('白'),
      信任: z.coerce.number().transform(v => _.clamp(v, 0, 100)).prefault(0),
      崩溃度: z.coerce.number().transform(v => _.clamp(v, 0, 100)).prefault(0),
      可处刑状态: z.coerce.boolean().prefault(false)
    }),
    雨: z.object({
      状态: z.string().prefault('未会合'),
      神核灯: z.enum(['白', '黄', '红', '粉', '紫']).prefault('白'),
      信任: z.coerce.number().transform(v => _.clamp(v, 0, 100)).prefault(0),
      崩溃度: z.coerce.number().transform(v => _.clamp(v, 0, 100)).prefault(0),
      可处刑状态: z.coerce.boolean().prefault(false)
    }),
    雪: z.object({
      状态: z.string().prefault('资料未揭示'),
      神核灯: z.enum(['白', '黄', '红', '粉', '紫']).prefault('白'),
      信任: z.coerce.number().transform(v => _.clamp(v, 0, 100)).prefault(0),
      崩溃度: z.coerce.number().transform(v => _.clamp(v, 0, 100)).prefault(0),
      可处刑状态: z.coerce.boolean().prefault(false)
    })
  })
});

export type Schema = z.output<typeof Schema>;
