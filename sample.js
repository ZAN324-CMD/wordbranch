// Original learning examples. The third column is a study suggestion, not exam frequency.
const examples=[
['基础英语',`accept|v.|接受|重点|accept an invitation 接受邀请
access|n.|入口；使用权|辨析|have access to 有权使用
accident|n.|事故；意外|识别|by accident 偶然
according|prep.|根据；按照（与 to 连用）|重点|according to the map 根据地图
account|n.|账户；叙述|重点|open an account 开立账户
accountant|n.|会计；会计师|辨析|an accountant 一名会计
achieve|v.|实现；完成|重点|achieve a goal 实现目标
achievement|n.|成就；成绩|辨析
act|v.|行动；表演|辨析
action|n.|行动|重点|take action 采取行动
active|adj.|活跃的；积极的|重点
activity|n.|活动|辨析
adapt|v.|适应；改编|辨析|adapt to change 适应变化
adopt|v.|采纳；收养|辨析
advice|n.|建议|重点|a piece of advice 一条建议
advise|v.|建议|辨析|advise someone to do something
affect|v.|影响|辨析
agree|v.|同意|重点|agree with someone 同意某人的看法
agreement|n.|协议；同意|辨析
allow|v.|允许|重点
alone|adv.|独自|辨析
along|prep.|沿着|辨析
apply|v.|申请；应用|重点
avoid|v.|避免|重点|avoid doing something 避免做某事
borrow|v.|借入|重点
bring|v.|带来|重点
build|v.|建造|识别
business|n.|商业；事务|识别
choose|v.|选择|重点
choice|n.|选择|辨析
compare|v.|比较|辨析
complete|v.|完成|辨析
cost|v.|花费|重点
decide|v.|决定|重点
decision|n.|决定|辨析
different|adj.|不同的|重点
difference|n.|区别|辨析
effect|n.|效果；影响|辨析
enjoy|v.|享受；喜欢|重点
experience|n.|经验；经历|重点
family|n.|家庭|识别
find|v.|找到|重点
friend|n.|朋友|识别
friendly|adj.|友好的|辨析
give|v.|给予|重点
good|adj.|好的|识别
hard|adv.|努力地|重点|work hard 努力工作
hardly|adv.|几乎不|辨析|hardly ever 几乎从不
health|n.|健康|重点
healthy|adj.|健康的|辨析
interest|n.|兴趣；利息|重点
interested|adj.|感兴趣的|辨析
interesting|adj.|令人感兴趣的|辨析
interview|n.|面试；访谈|重点
interviewee|n.|受访者；应聘者|辨析
interviewer|n.|采访者；面试官|辨析
job|n.|工作岗位|识别
keep|v.|保持；保留|重点
know|v.|知道|重点
late|adj.|迟到的|重点
later|adv.|后来|辨析
latest|adj.|最新的|辨析
learn|v.|学习|重点
lend|v.|借出|辨析
look after|phr.|照顾|重点
make|v.|制作；使得|重点
manage|v.|管理；设法做到|重点
manager|n.|经理|辨析
near|prep.|在……附近|识别
nearly|adv.|几乎|辨析
offer|v.|提供|重点
order|n.|订单；次序|重点
pay|v.|支付|重点
plan|n.|计划|重点
plane|n.|飞机|辨析
plant|n.|植物；工厂|辨析
quiet|adj.|安静的|辨析
quite|adv.|相当|辨析
read|v.|阅读|重点
ready|adj.|准备好的|识别
receive|v.|收到|重点
remember|v.|记得|重点
spend|v.|花费；度过|重点
study|v.|学习；研究|重点
succeed|v.|成功|辨析
success|n.|成功|重点
successful|adj.|成功的|辨析
successfully|adv.|成功地|辨析
take|v.|拿；带走|重点
teacher|n.|老师|识别
think|v.|思考|重点
though|conj.|虽然|辨析
through|prep.|穿过|辨析
use|v.|使用|重点
useful|adj.|有用的|辨析
visit|v.|拜访；参观|识别
visitor|n.|游客；访客|辨析
work|v.|工作；运转|重点
write|v.|写|重点
writer|n.|作家|辨析`],
['旅行短语',`book a room|预订房间
boarding pass|登机牌
check in|办理入住或值机
check out|退房
city centre|市中心
credit card|信用卡
departure time|出发时间
direct flight|直飞航班
double room|双人间
get off|下车
get on|上车
hand luggage|手提行李
one-way ticket|单程票
passport control|护照检查
return ticket|往返票
single room|单人间
take off|起飞
tour guide|导游
train station|火车站
travel insurance|旅行保险`],
['计算机词汇',`array|数组
branch|分支
browser|浏览器
cache|缓存
class|类
client|客户端
code|代码
commit|提交
compile|编译
compiler|编译器
component|组件
data|数据
database|数据库
debug|调试
directory|目录
file|文件
function|函数
interface|接口
library|库
loop|循环
network|网络
object|对象
program|程序
programmer|程序员
repository|仓库
request|请求
response|响应
server|服务器
string|字符串
variable|变量`]
].map(([name,text],n)=>({id:'sample'+n,name,words:WB.normalize(text.split('\n').map(line=>{
  const [word,pos,meaning,level,example]=line.split('|');
  return {word,pos:meaning?pos:'',meaning:meaning||pos,level,example};
})).words}));
