
/* Short Chinese phrases, synonyms and local lexical ranking. No network or analytics. */
(function(){
 'use strict';
 const clean=s=>String(s).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
 const shortcut=['年终述职','Excel看板','写周报','画图生图','会议纪要','排版改坏了'];
 const groups=[
  ['四页述职 4页述职 年终述职 年终总结 年度总结 年终汇报 年度述职 汇报材料 工作总结 个人总结 述职报告 晋升述职 做ppt 做幻灯片 述职 年终 演示文稿 ppt pptx 幻灯片','2.1 2.2 2.4'],
  ['没有业绩 没业绩 没数据 没有数据 没思路 没有思路 不知道怎么写 不会写 打杂 杂活 流水账 写不出来 怎么写贡献 个人贡献 写贡献','2.2 1.3 2.1'],
  ['改一页 精修 局部修改 只改 单页 只改一页 柱状图改 图表改 对比页 激活率对照 对照实验','2.4 8.3'],
  ['写提示词 指令 提示词 提问 提示语 prompt prompts 万能公式 万能提问 需求怎么写 不会提问 不知道怎么问 不会问 没头绪 说不清','1.3 2.1 5.1'],
  ['怎么用 入门 从零开始 新手 怎么开始 开始用 侧边栏 登录 豆包工作 工作模式 找不到入口 在哪打开 入口 上传 加号 附件 模型 选模型','1.1 1.3'],
  ['数据分析 做数据 数据报表 分析数据 销售数据 经营报表 销售表 整理数据 数据图表 透视表 做报表 交报表 报表 数据可视化 可视化 仪表盘 大屏 经营数据 销售分析 年度经营 数据看板 经营看板 excel看板 做表格 做表 表格 图表 画图表 表格分析 看板 excel excle exel exsel xlsx 柱状图 经营分析 html 仪表盘 交互看板 经营仪表盘 全渠道 季度联动 Q4 bi','3.4 3.2 3.5'],
  ['公式 表格公式 函数 求和 合计 单元格 表头 查找 xlookup vlookup sumif sumifs if 计算公式 算公式 写公式 公式错误','3.2 3.4 8.4'],
  ['月报复盘 经营复盘 月报 环比 同比 下降 下滑 销售额 净销售 渠道分析 数据解读 写结论 销量 分析原因','3.5 3.4 8.4'],
  ['开会 刚开完会 纪要 会议纪要 会议记录 会议总结 会议待办 散会 待办 拆任务 会议 开完会 提取行动项 会后','4.4 7.1 4.5'],
  ['周报 写周报 做周报 交周报 整理周报 周总结 周小结 工作周报 周会小结 日报 写日报 进度汇报 本周工作 周报怎么写 工作记录','4.3 7.4 2.1'],
  ['催进度 催稿 催人 发邮件 邮件 延期 催办 怎么催 要反馈 催回复 催同事 沟通话术 客户沟通','4.5 4.4'],
  ['画图 作图 配图 出图 做图 生成图片 ai绘画 生图 画图生图 文生图 生成照片 香氛 香水 静物图 图片生成 光影 seedream 海报 商品图 画一张 耳机 金属 钛金属 听见细节 琥珀浮光 水晶 香氛瓶 耳罩','5.1 5.3 5.6'],
  ['封面 小红书封面 竖图 方图 封面排版 裁剪 裁切 商品主图 主图 两种尺寸 图文排版','5.3 5.1 5.6'],
  ['小红书 图文笔记 红书 分镜 带货 选题 种草 做笔记 小红书笔记 做自媒体','5.6 5.3 5.1'],
  ['飞书协作 飞书妙记 飞书 妙记 多维表格 会议转写 认领任务 待办表','7.1 4.4 7.4'],
  ['保存技能 定制技能 周报自动化 周报技能 技能 skill skills 自动化 工作流 复用周报 自动写周报','7.4 4.3 7.1'],
  ['改坏了 改坏 改乱了 排版改坏了 排版 改丑了 太丑 版式 美化 重做 封面压字 文字重叠 恢复 还原 翻车 排版乱 对齐 文字太多 错位 图片压字 人物被裁 急救','8.3 2.4 5.3'],
  ['数据不对 数据错了 数字不对 算错 数字对不上 对不上 百分比 百分点 分母 退款率 口径 统计核对 核对数据 环比增幅','8.4 3.2 3.5']
 ].map(([words,ids])=>[words.split(' '),ids.split(' ')]);
 const topics=[
  [/耳机|听见细节|钛|金属|耳罩/,[28]], [/香氛|琥珀浮光|水晶|玻璃瓶/,[27,29]], [/激活率对照|对照实验/,[9]],
  [/mcp|只读简报/,[43]],[/多维表格/,[39,52,38]],[/怎么写简历|改简历|简历|求职/,[36,37]],
  [/答辩/,[13]],[/面试/,[37,36]],[/论文|文献/,[33]],[/英语|口语/,[35]],[/视频|热评/,[31]],
  [/接单|副业|试稿/,[46]],[/发票|报价单/,[17]],[/乱码|下载|文件打不开|导不出/,[59,4]],
  [/pdf|长文|读文档/,[21,22]],[/合并表格|合表|清洗数据|数据清洗/,[14]],[/行业简报|定时任务/,[42]]
 ];
 const segment=typeof Intl.Segmenter==='function'?new Intl.Segmenter('zh-CN',{granularity:'word'}):null;
 const ignore=new Set(['帮我','怎么','如何','一下','想要','这个','可以','一个','今天','还有','能不能','豆包','需要','不会','什么','给我','制作','你能','现在','自己','工作','我要','想做']);
 const {lessons,codes}=window.COURSE;
 const index=(item,lib)=>{
  const values=lib?[item.title,item.body]:[item.title,item.result,...item.steps,item.tip,...item.prompts.map(n=>codes[n].title)];
  return [item,clean(values[0]),clean(values.slice(1).join(' '))];
 };
 const courses=lessons.map(l=>index(l,false)), suite=codes.map(c=>index(c,true));
 function find(q,lib=false,cat=0){
  const hay=(lib?suite:courses).filter(([o])=>!cat||o.ch===cat);
  const raw=q.normalize('NFKC').trim().toLowerCase().slice(0,128);
  const query=clean(raw);
  if(!query)return hay.map(([o])=>o);
  const code=/^([1-8])[\s.\-·]+([1-9])(?:节|课)?$/.exec(raw);
  const byId=!lib&&raw==='5.2'?'5.1':code?code[1]+'.'+code[2]:'';
  const pieces=new Set(raw.split(/[^\p{L}\p{N}]+/u).filter(Boolean));
  if(segment)for(const {segment:t,isWordLike} of segment.segment(raw)){if(isWordLike&&t.length>1)pieces.add(t)}
  const tokens=[...pieces].filter(t=>t.length>1&&!ignore.has(t));
  const weights={};
  for(const [lex,order] of groups){
   let strength=0;
   for(const alias of lex){
    if(query===alias)strength=Math.max(strength,1800);
    else if(query.includes(alias))strength=Math.max(strength,190+alias.length*64);
   }
   if(order[0]==='1.1'&&strength<1800)strength*=.45;
   if(strength)order.forEach((id,i)=>{weights[id]=Math.max(weights[id]||0,strength*[1,.56,.37][i])});
  }
  const direct=topics.find(([pattern])=>pattern.test(query))?.[1]||[];
  const scored=[];
  for(const [o,title,details] of hay){
   const id=lib?o.origin:o.id;
   if(byId){if(id===byId)scored.push([o,999]);continue}
   const boost=weights[id]||0;
   let score=boost*(lib&&!o.lesson?0.68:1);
   if(lib&&direct.includes(o.id))score+=3150-direct.indexOf(o.id)*500;
   if(title.includes(query))score+=156;else if(details.includes(query)&&query.length>1)score+=45;
   for(const term of tokens)score+=title.includes(term)?25:details.includes(term)?7:0;
   if(!score&&query.length>2){
    // Backstop for compound words on browsers without Segmenter.
    for(let i=0;i<query.length-1;i++){
     const pair=query.slice(i,i+2);
     if(!ignore.has(pair)&&title.includes(pair)){score+=5}
    }
   }
   if(score>0)scored.push([o,score]);
  }
  const high=scored.some(([,n])=>n>=190);
  return scored.filter(([,n])=>!high||n>=40).sort((a,b)=>b[1]-a[1]).map(([o])=>o);
 }
 window.workSearch={find,shortcut};
})();


