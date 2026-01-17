import { 
  Users, 
  FileText, 
  Music, 
  Home, 
  Megaphone, 
  HeartHandshake, 
  BookOpen, 
  Gavel
} from 'lucide-react';
import { Department, Quote } from './types';

export const QUOTES: Quote[] = [
  { id: 1, text: "又是努力的一天，为你点赞" },
  { id: 2, text: "追光的人，终会光芒万丈" },
  { id: 3, text: "星光不问赶路人，时光不负有心人" },
  { id: 4, text: "每一份坚持都是成功的累积" },
  { id: 5, text: "梦想的彼岸，是奋斗的起点" },
  { id: 6, text: "保持热爱，奔赴山海" },
  { id: 7, text: "今天也是元气满满的一天" },
  { id: 8, text: "不啻微芒，造炬成阳" },
  { id: 9, text: "心有猛虎，细嗅蔷薇" },
  { id: 10, text: "未来可期，不负韶华" }
];

export const DEPARTMENTS: Department[] = [
  {
    id: 'secretariat',
    name: '秘书处',
    icon: FileText,
    memberCount: 12,
    leaders: '刘洋、陈静',
    description: '作为核心枢纽，承担统筹协调与成长激励职能。负责年度表彰典礼与毕业典礼的筹备协办，聚焦优秀学生表彰与毕业生服务，是组织高效运转的“大脑”。',
    isCore: true,
    duties: ['年度表彰典礼筹办', '毕业典礼统筹', '部门协调统筹', '制度建设与维护', '金字塔青年领袖计划']
  },
  {
    id: 'presidium',
    name: '主席团',
    icon: Gavel,
    memberCount: 3,
    leaders: '张明、李华',
    description: '宏观把控促进会发展方向，决策重大事项，引领各部门围绕学生成长核心需求开展工作。',
    isCore: true, 
  },
  {
    id: 'culture',
    name: '文体部',
    icon: Music,
    memberCount: 18,
    leaders: '王芳',
    description: '深耕校园文化建设，牵头打造“四季人文·冬季艺术季”等品牌活动，通过音乐节、歌唱比赛等形式，营造浓厚的人文艺术氛围，展现学子青春风采。',
    duties: ['冬季艺术季策划', '草坪音乐节', '“今晚不打YOUNG”晚会', '歌唱比赛组织']
  },
  {
    id: 'life',
    name: '生活部',
    icon: Home,
    memberCount: 15,
    leaders: '孙强',
    description: '主要负责公共空间维护、学促会内部系统维护及分院级通知平台搭建。通过精细化管理与技术赋能，保障公共空间秩序，提升组织运行效率，并开展公共空间系列活动，丰富校园生活。',
    duties: ['公共空间维护', '学促会系统维护', '分院级通知平台搭建', '公共空间系列活动', '北E场地预约审批']
  },
  {
    id: 'publicity',
    name: '宣传部',
    icon: Megaphone,
    memberCount: 20,
    leaders: '李华',
    description: '负责品牌形象建设与活动全案宣发。通过“成长故事征集”、新媒体矩阵运营及高质量影像记录，全方位传播“四季人文”等大型活动价值，树立优秀榜样。',
    duties: ['活动全案策划宣发', '成长故事征集', '新媒体矩阵运营', '校园文化推广']
  },
  {
    id: 'volunteer',
    name: '志愿服务部',
    icon: HeartHandshake,
    memberCount: 25,
    leaders: '张明',
    description: '以“奉献、友爱、互助、进步”为宗旨，开展“学雷锋·志愿行”、儿童大地艺术节服务及特殊儿童关爱等活动，提升学生社会责任感与实践能力。',
    duties: ['学雷锋系列活动', '大地艺术节志愿服务', '特殊儿童关爱', '校园公益回收']
  },
  {
    id: 'study',
    name: '学习部',
    icon: BookOpen,
    memberCount: 22,
    leaders: '朱杰',
    description: '推动学风建设，牵头打造“四季人文·学术季”。汇聚行业专家，展示项目式学习成果，举办“启思”讲座与技能竞赛，助力学生从学习者向行动者蜕变。',
    duties: ['“四季人文”学术季', '项目式成果展', '“启思”学术讲座', '教学技能竞赛']
  }
];