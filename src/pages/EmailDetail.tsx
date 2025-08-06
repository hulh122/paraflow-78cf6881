import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Email, EmailAccount } from '../types';

// Mock data for demonstration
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

const mockEmail: Email = {
  id: '1',
  sender: { name: '李明', email: 'liming@company.com', avatar: '李' },
  subject: '【重要】Q4季度报告审核',
  preview: '请查收Q4季度财务报告，需要您在本周五前完成审核并提供反馈意见...',
  timestamp: '2024年1月15日 上午 10:30',
  isRead: false,
  isImportant: true,
  hasAttachment: true,
  category: 'urgent',
  account: 'gmail'
};

const mockAttachments = [
  {
    id: '1',
    name: 'Q4财务报告_2024.pdf',
    size: '2.3 MB',
    type: 'pdf',
    icon: 'fas fa-file-pdf',
    color: 'bg-red-50 text-red-600'
  },
  {
    id: '2',
    name: '预算分析表_Q4.xlsx',
    size: '1.8 MB',
    type: 'excel',
    icon: 'fas fa-file-excel',
    color: 'bg-green-50 text-green-600'
  }
];

function EmailDetail() {
  const [replyContent, setReplyContent] = useState('');
  const [isReplyExpanded, setIsReplyExpanded] = useState(false);
  
  const toggleReplyExpanded = () => {
    setIsReplyExpanded(!isReplyExpanded);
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
              <Link to="/" className="flex items-center gap-3 px-3 py-2 text-sm text-white bg-[#314158] rounded-md mb-2">
                <div className="flex items-center justify-center w-4 h-4">
                  <i className="fas fa-inbox text-sm"></i>
                </div>
                <span>统一收件箱</span>
              </Link>
              <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm text-[#1e2939] rounded-md mb-2 hover:bg-gray-50">
                <div className="flex items-center justify-center w-4 h-4">
                  <i className="fas fa-paper-plane text-sm"></i>
                </div>
                <span>已发送</span>
              </a>
              <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm text-[#1e2939] rounded-md mb-2 hover:bg-gray-50">
                <div className="flex items-center justify-center w-4 h-4">
                  <i className="fas fa-pen-to-square text-sm"></i>
                </div>
                <span>草稿</span>
              </a>
              <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm text-[#1e2939] rounded-md mb-2 hover:bg-gray-50">
                <div className="flex items-center justify-center w-4 h-4">
                  <i className="fas fa-box-archive text-sm"></i>
                </div>
                <span>已归档</span>
              </a>
              <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm text-[#1e2939] rounded-md hover:bg-gray-50">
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
        <main className="flex-1 bg-white overflow-y-auto">
          {/* Email Header Actions */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <Link
                  to="/"
                  className="flex items-center gap-2 px-3 py-1 text-sm text-[#1e2939] border border-gray-200 rounded-md hover:bg-gray-50"
                >
                  <div className="flex items-center justify-center w-4 h-4">
                    <i className="fas fa-arrow-left text-sm"></i>
                  </div>
                  <span>返回</span>
                </Link>
                <h1 className="text-lg font-medium text-[#1e2939]">{mockEmail.subject}</h1>
              </div>
              <div className="flex items-center gap-2">
                <button className="px-3 py-1 text-sm text-[#1e2939] border border-gray-200 rounded-md hover:bg-gray-50">
                  回复
                </button>
                <button className="px-3 py-1 text-sm text-[#1e2939] border border-gray-200 rounded-md hover:bg-gray-50">
                  全部回复
                </button>
                <button className="px-3 py-1 text-sm text-[#1e2939] border border-gray-200 rounded-md hover:bg-gray-50">
                  转发
                </button>
                <div className="w-px h-4 bg-gray-200"></div>
                <button className="px-3 py-1 text-sm text-[#1e2939] border border-gray-200 rounded-md hover:bg-gray-50">
                  <i className="fas fa-box-archive text-sm"></i>
                </button>
                <button className="px-3 py-1 text-sm text-[#1e2939] border border-gray-200 rounded-md hover:bg-gray-50">
                  <i className="fas fa-trash text-sm"></i>
                </button>
                <button className="px-3 py-1 text-sm text-[#1e2939] border border-gray-200 rounded-md hover:bg-gray-50">
                  <i className="fas fa-print text-sm"></i>
                </button>
              </div>
            </div>

            {/* Email Metadata */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 bg-gray-300 rounded-full">
                    <span className="text-sm font-medium text-gray-600">{mockEmail.sender.avatar}</span>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-[#1e2939]">{mockEmail.sender.name}</div>
                    <div className="text-xs text-gray-500">{mockEmail.sender.email}</div>
                  </div>
                </div>
                <div className="text-sm text-gray-500">{mockEmail.timestamp}</div>
              </div>
              <div className="text-xs text-gray-500 mb-2">
                <span>收件人：</span>
                <span>work@company.com, team@company.com</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs px-2 py-1 bg-red-50 text-red-700 rounded-sm">重要</span>
                <div className="text-xs text-gray-500 flex items-center gap-1">
                  <i className="fas fa-paperclip text-sm"></i>
                  <span>2个附件</span>
                </div>
              </div>
            </div>
          </div>

          {/* Email Content */}
          <div className="p-6">
            <div className="prose max-w-none">
              <p className="mb-4 text-sm leading-relaxed text-[#1e2939]">您好，</p>
              <p className="mb-4 text-sm leading-relaxed text-[#1e2939]">希望您一切顺利。我写这封邮件是想请您查收Q4季度的财务报告，该报告需要您的审核和反馈。</p>
              <p className="mb-4 text-sm leading-relaxed text-[#1e2939]">报告中包含了以下重要内容：</p>
              <ul className="mb-4 pl-4 text-sm leading-relaxed text-[#1e2939]">
                <li>• Q4季度收入和支出详细分析</li>
                <li>• 各部门预算执行情况</li>
                <li>• 2024年第一季度预算预测</li>
                <li>• 风险评估和建议</li>
              </ul>
              <p className="mb-6 text-sm leading-relaxed text-[#1e2939]">请您在本周五（1月19日）前完成审核并提供反馈意见。如果您有任何问题或需要额外的信息，请随时联系我。</p>
              <p className="mb-4 text-sm leading-relaxed text-[#1e2939]">谢谢您的时间和关注。</p>
              <p className="text-sm leading-relaxed text-[#1e2939]">
                <span>此致，</span><br/>
                <span>李明</span><br/>
                <span>财务部经理</span><br/>
                <span>liming@company.com</span><br/>
                <span>电话：010-12345678</span>
              </p>
            </div>

            {/* Attachments */}
            <div className="mt-6 p-4 bg-gray-50 rounded-md">
              <h4 className="text-sm font-medium text-[#1e2939] mb-3">附件 (2个)</h4>
              <div>
                {mockAttachments.map(attachment => (
                  <div key={attachment.id} className="flex items-center gap-3 p-2 mb-2 last:mb-0 bg-white border border-gray-200 rounded-sm">
                    <div className={`flex items-center justify-center w-8 h-8 rounded-sm ${attachment.color}`}>
                      <i className={`${attachment.icon} text-sm`}></i>
                    </div>
                    <div className="flex-1">
                      <div className="text-sm text-[#1e2939]">{attachment.name}</div>
                      <div className="text-xs text-gray-500">{attachment.size}</div>
                    </div>
                    <button className="text-xs text-gray-600 p-1 hover:text-gray-800">
                      <i className="fas fa-download"></i>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* AI Suggestions */}
          <div className="mx-6 mb-6 p-4 bg-gray-50 border border-gray-200 rounded-md">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-5 h-5">
                <i className="fas fa-brain text-[#314158]"></i>
              </div>
              <h3 className="text-sm font-medium text-[#1e2939]">AI 智能建议</h3>
            </div>
            
            <div className="mb-4">
              <h4 className="text-xs font-medium text-gray-700 mb-2">邮件摘要</h4>
              <p className="text-xs leading-relaxed text-gray-600 p-3 bg-white border border-gray-200 rounded-sm">
                李明请求您在本周五前审核Q4财务报告，报告包含收入支出分析、预算执行情况、2024年Q1预测和风险评估。附件包含PDF报告和Excel分析表。
              </p>
            </div>
            
            <div>
              <h4 className="text-xs font-medium text-gray-700 mb-2">智能回复建议</h4>
              <div className="grid grid-cols-3 gap-2">
                <button className="text-xs p-2 bg-white border border-gray-200 rounded-sm hover:bg-gray-50 text-left">
                  <i className="fas fa-check mr-1 text-green-500"></i>
                  <span>确认收到，将按时审核</span>
                </button>
                <button className="text-xs p-2 bg-white border border-gray-200 rounded-sm hover:bg-gray-50 text-left">
                  <i className="fas fa-clock-four mr-1 text-yellow-500"></i>
                  <span>需要延期到下周</span>
                </button>
                <button className="text-xs p-2 bg-white border border-gray-200 rounded-sm hover:bg-gray-50 text-left">
                  <i className="fas fa-calendar mr-1 text-blue-500"></i>
                  <span>安排会议讨论</span>
                </button>
              </div>
            </div>
          </div>

          {/* Reply Section */}
          <div className="mx-6 mb-6 border border-gray-200 rounded-md">
            <div className="flex items-center justify-between p-4 bg-gray-50 border-b border-gray-200">
              <h3 className="text-sm font-medium text-[#1e2939]">回复</h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={toggleReplyExpanded}
                  className="text-xs text-gray-600 p-1 hover:text-gray-800"
                >
                  <i className={`fas ${isReplyExpanded ? 'fa-compress' : 'fa-expand'}`}></i>
                </button>
                <button className="text-xs text-gray-600 p-1 hover:text-gray-800">
                  <i className="fas fa-times"></i>
                </button>
              </div>
            </div>
            
            <div className="p-4">
              <div className="mb-4">
                <div className="text-xs text-gray-500 flex items-center gap-2 mb-2">
                  <span>收件人：</span>
                  <span className="text-[#1e2939]">liming@company.com</span>
                </div>
                <div className="text-xs text-gray-500 flex items-center gap-2">
                  <span>主题：</span>
                  <span className="text-[#1e2939]">回复：【重要】Q4季度报告审核</span>
                </div>
              </div>
              
              <textarea
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                placeholder="撰写回复内容..."
                className={`w-full p-3 text-sm bg-white border border-gray-200 rounded-sm resize-none ${
                  isReplyExpanded ? 'min-h-[200px]' : 'min-h-[120px]'
                }`}
              />
              
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-2">
                  <button className="text-xs text-gray-600 p-1 hover:text-gray-800">
                    <i className="fas fa-bold"></i>
                  </button>
                  <button className="text-xs text-gray-600 p-1 hover:text-gray-800">
                    <i className="fas fa-italic"></i>
                  </button>
                  <button className="text-xs text-gray-600 p-1 hover:text-gray-800">
                    <i className="fas fa-underline"></i>
                  </button>
                  <div className="w-px h-4 bg-gray-300 mx-1"></div>
                  <button className="text-xs text-gray-600 flex items-center gap-1 p-1 hover:text-gray-800">
                    <i className="fas fa-paperclip"></i>
                    <span>附件</span>
                  </button>
                  <button className="text-xs text-gray-600 flex items-center gap-1 p-1 hover:text-gray-800">
                    <i className="fas fa-brain"></i>
                    <span>AI优化</span>
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <button className="text-sm text-gray-600 px-3 py-1 hover:text-gray-800">
                    取消
                  </button>
                  <button className="text-sm text-white bg-[#314158] px-4 py-1 rounded-md hover:bg-[#2a3a52]">
                    发送
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default EmailDetail;