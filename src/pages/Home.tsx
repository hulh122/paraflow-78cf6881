import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Email, EmailAccount, AIInsight, FilterType, SortType } from '../types';

// Mock data
const mockAccounts: EmailAccount[] = [
  {
    id: '1',
    name: 'work@company.com',
    email: 'work@company.com',
    provider: 'gmail',
    unreadCount: 5
  },
  {
    id: '2',
    name: 'personal@outlook.com',
    email: 'personal@outlook.com',
    provider: 'outlook',
    unreadCount: 2
  }
];

const mockEmails: Email[] = [
  {
    id: '1',
    sender: { name: '李明', email: 'liming@company.com', avatar: '李' },
    subject: '【重要】Q4季度报告审核',
    preview: '请查收Q4季度财务报告，需要您在本周五前完成审核并提供反馈意见...',
    timestamp: '上午 10:30',
    isRead: false,
    isImportant: true,
    hasAttachment: true,
    category: 'urgent',
    account: 'gmail'
  },
  {
    id: '2',
    sender: { name: '张华', email: 'zhanghua@company.com', avatar: '张' },
    subject: '项目进度更新',
    preview: '本周项目进展顺利，预计下周可以完成第一阶段的开发工作...',
    timestamp: '昨天',
    isRead: true,
    isImportant: false,
    hasAttachment: false,
    category: 'work',
    account: 'gmail'
  },
  {
    id: '3',
    sender: { name: '王小明', email: 'wangxiaoming@company.com', avatar: '王' },
    subject: '会议邀请：产品讨论会',
    preview: '诚邀您参加下周三下午2点的产品讨论会，地址在会议室A...',
    timestamp: '2天前',
    isRead: false,
    isImportant: false,
    hasAttachment: false,
    category: 'meeting',
    account: 'gmail'
  },
  {
    id: '4',
    sender: { name: '系统通知', email: 'system@company.com', avatar: '系' },
    subject: '密码即将过期提醒',
    preview: '您的账户密码将在7天后过期，请及时更新密码以确保账户安全...',
    timestamp: '3天前',
    isRead: true,
    isImportant: false,
    hasAttachment: false,
    category: 'system',
    account: 'gmail'
  },
  {
    id: '5',
    sender: { name: '刘经理', email: 'liujingli@company.com', avatar: '刘' },
    subject: '团队建设活动安排',
    preview: '下个月的团队建设活动初步安排已经确定，请查看附件中的详细行程...',
    timestamp: '1周前',
    isRead: false,
    isImportant: false,
    hasAttachment: true,
    category: 'activity',
    account: 'outlook'
  },
  {
    id: '6',
    sender: { name: '陈设计师', email: 'chensheji@company.com', avatar: '陈' },
    subject: 'UI设计稿修改建议',
    preview: '根据昨天的讨论，对首页的设计稿进行了一些调整，请查看最新版本...',
    timestamp: '1周前',
    isRead: true,
    isImportant: false,
    hasAttachment: false,
    category: 'design',
    account: 'outlook'
  }
];

const mockAIInsights: AIInsight[] = [
  {
    type: 'urgent',
    title: '紧急邮件',
    count: 2,
    color: 'bg-red-500'
  },
  {
    type: 'work',
    title: '工作邮件',
    count: 15,
    color: 'bg-blue-500'
  },
  {
    type: 'processed',
    title: '已处理',
    count: 7,
    color: 'bg-green-500'
  }
];

function Home() {
  const [selectedEmails, setSelectedEmails] = useState<string[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [sort, setSort] = useState<SortType>('time');

  const toggleEmailSelection = (emailId: string) => {
    setSelectedEmails(prev => 
      prev.includes(emailId) 
        ? prev.filter(id => id !== emailId)
        : [...prev, emailId]
    );
  };

  const getCategoryStyle = (category: Email['category']) => {
    const styles = {
      urgent: 'bg-red-50 text-red-700',
      work: 'bg-blue-50 text-blue-700', 
      meeting: 'bg-green-50 text-green-700',
      system: 'bg-yellow-50 text-yellow-700',
      activity: 'bg-purple-50 text-purple-700',
      design: 'bg-blue-50 text-blue-700'
    };
    return styles[category];
  };

  const getCategoryLabel = (category: Email['category']) => {
    const labels = {
      urgent: '重要',
      work: '工作',
      meeting: '会议', 
      system: '系统',
      activity: '活动',
      design: '设计'
    };
    return labels[category];
  };

  return (
    <div className="w-[1440px] min-h-[900px] font-[-apple-system,BlinkMacSystemFont,'Segoe UI'] bg-white" style={{ lineHeight: 1.4 }}>
      {/* Header */}
      <header className="flex items-center w-full h-16 px-6 border-b border-gray-200 bg-white">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-8 h-8 bg-[#314158] rounded-md">
            <i className="fas fa-envelope text-sm text-white"></i>
          </div>
          <h1 className="text-xl font-medium text-[#1e2939]">MailFlow</h1>
        </div>
        <div className="flex-1 max-w-112 mx-8">
          <div className="relative">
            <input
              type="text"
              placeholder="搜索邮件..."
              className="w-full px-4 py-2 pl-10 text-sm border border-gray-200 rounded-md bg-gray-50"
            />
            <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center justify-center w-4 h-4">
              <i className="fas fa-search text-sm text-gray-400"></i>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Link 
            to="/compose"
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#314158] rounded-md hover:bg-[#2a3a52]"
          >
            <div className="flex items-center justify-center w-4 h-4">
              <i className="fas fa-pen-to-square text-sm"></i>
            </div>
            <span>撰写</span>
          </Link>
          <Link 
            to="/settings"
            className="flex items-center justify-center w-8 h-8 bg-gray-300 rounded-full hover:bg-gray-400"
          >
            <i className="fas fa-user text-sm text-gray-600"></i>
          </Link>
        </div>
      </header>

      <div className="flex w-full">
        {/* Sidebar */}
        <aside className="w-64 shrink-0 border-r border-gray-200 bg-white overflow-y-auto">
          <div className="p-4">
            <nav>
              <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm text-white bg-[#314158] rounded-md mb-2">
                <div className="flex items-center justify-center w-4 h-4">
                  <i className="fas fa-inbox text-sm"></i>
                </div>
                <span>统一收件箱</span>
              </a>
              <Link to="/auth" className="flex items-center gap-3 px-3 py-2 text-sm text-[#1e2939] rounded-md mb-2 hover:bg-gray-50">
                <div className="flex items-center justify-center w-4 h-4">
                  <i className="fas fa-sign-in-alt text-sm"></i>
                </div>
                <span>登录</span>
              </Link>
              <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm text-[#1e2939] rounded-md mb-2">
                <div className="flex items-center justify-center w-4 h-4">
                  <i className="fas fa-pen-to-square text-sm"></i>
                </div>
                <span>草稿</span>
              </a>
              <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm text-[#1e2939] rounded-md mb-2">
                <div className="flex items-center justify-center w-4 h-4">
                  <i className="fas fa-box-archive text-sm"></i>
                </div>
                <span>已归档</span>
              </a>
              <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm text-[#1e2939] rounded-md">
                <div className="flex items-center justify-center w-4 h-4">
                  <i className="fas fa-trash text-sm"></i>
                </div>
                <span>垃圾箱</span>
              </a>
            </nav>
            
            <div className="divider-line mt-4 mb-4"></div>
            
            <div>
              <h3 className="px-3 mb-3 text-xs font-medium text-gray-500">邮箱账户</h3>
              <div>
                {mockAccounts.map(account => (
                  <div key={account.id} className="px-3 mb-2">
                    <div className="flex items-center gap-2 text-sm text-[#1e2939]">
                      <div className="flex items-center justify-center w-4 h-4">
                        <i className={`${account.provider === 'gmail' ? 'fab fa-google text-red-500' : 'fab fa-microsoft text-blue-500'} text-sm`}></i>
                      </div>
                      <span>{account.email}</span>
                    </div>
                    <div className="mt-1 ml-6">
                      <a href="#" className="block mb-1 text-xs text-gray-500">收件箱 ({account.unreadCount})</a>
                      <a href="#" className="block text-xs text-gray-500">已发送</a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col bg-white overflow-hidden">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-medium text-[#1e2939]">统一收件箱</h2>
              <div className="flex items-center gap-2">
                <button className="px-3 py-1 text-sm text-[#1e2939] border border-gray-200 rounded-md">
                  <div className="inline-block w-4 h-4 mr-1">
                    <i className="fas fa-sync text-sm"></i>
                  </div>
                  <span>刷新</span>
                </button>
                <button className="px-3 py-1 text-sm text-[#1e2939] border border-gray-200 rounded-md">全部已读</button>
                <button className="px-3 py-1 text-sm text-[#1e2939] border border-gray-200 rounded-md">归档</button>
                <button className="px-3 py-1 text-sm text-[#1e2939] border border-gray-200 rounded-md">删除</button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <select 
                  value={filter}
                  onChange={(e) => setFilter(e.target.value as FilterType)}
                  className="px-3 py-1 text-sm border border-gray-200 rounded-md bg-white"
                >
                  <option value="all">全部</option>
                  <option value="unread">未读</option>
                  <option value="important">重要</option>
                  <option value="attachments">有附件</option>
                </select>
                <select 
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortType)}
                  className="px-3 py-1 text-sm border border-gray-200 rounded-md bg-white"
                >
                  <option value="time">按时间排序</option>
                  <option value="sender">按发件人</option>
                  <option value="subject">按主题</option>
                </select>
              </div>
              <span className="text-sm text-gray-500">共 {mockEmails.length} 封邮件</span>
            </div>
          </div>

          {/* Email List */}
          <div className="flex-1 overflow-y-auto">
            <div>
              {mockEmails.map(email => (
                <div 
                  key={email.id}
                  className="flex items-center gap-4 px-4 py-4 border-b border-gray-100 hover:bg-gray-50"
                >
                  <input
                    type="checkbox"
                    checked={selectedEmails.includes(email.id)}
                    onChange={() => toggleEmailSelection(email.id)}
                    className="w-4 h-4 rounded-sm border-gray-200 text-[#314158]"
                  />
                  <div className={`w-2 h-2 rounded-full shrink-0 ${email.isRead ? '' : 'bg-blue-500'}`}></div>
                  <Link 
                    to={`/email/${email.id}`}
                    className="flex items-center gap-4 flex-1 min-w-0"
                  >
                    <div className="flex items-center justify-center w-10 h-10 bg-gray-300 rounded-full shrink-0">
                      <span className="text-sm font-medium text-gray-600">{email.sender.avatar}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className={`text-sm truncate ${email.isRead ? 'text-gray-600' : 'text-[#1e2939] font-medium'}`}>
                          {email.sender.name}
                        </h3>
                        <div className="flex items-center gap-2">
                          {email.hasAttachment && (
                            <div className="flex items-center justify-center w-4 h-4">
                              <i className="fas fa-paperclip text-sm text-gray-400"></i>
                            </div>
                          )}
                          <span className="text-xs text-gray-500 shrink-0">{email.timestamp}</span>
                        </div>
                      </div>
                      <p className={`text-sm truncate mb-1 ${email.isRead ? 'text-gray-600' : 'text-[#1e2939]'}`}>
                        {email.subject}
                      </p>
                      <p className="text-xs text-gray-500 truncate">{email.preview}</p>
                    </div>
                  </Link>
                  <div className="flex items-center gap-1">
                    <span className={`text-xs px-2 py-1 rounded-sm ${getCategoryStyle(email.category)}`}>
                      {getCategoryLabel(email.category)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Insights */}
          <div className="p-4 bg-gray-50 border-t border-gray-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="flex items-center justify-center w-5 h-5">
                <i className="fas fa-brain text-[#314158]"></i>
              </div>
              <h3 className="text-sm font-medium text-[#1e2939]">AI 洞察</h3>
            </div>
            <div className="grid grid-cols-3 gap-4 text-xs">
              {mockAIInsights.map(insight => (
                <div key={insight.type} className="p-3 bg-white border border-gray-200 rounded-md">
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-3 h-3 rounded-full ${insight.color}`}></div>
                    <span className="font-medium text-[#1e2939]">{insight.title}</span>
                  </div>
                  <p className="text-gray-500">
                    {insight.type === 'urgent' ? `${insight.count}封邮件需要今日回复` :
                     insight.type === 'work' ? `${insight.count}封工作相关邮件` :
                     `${insight.count}封邮件已处理完成`}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Home;