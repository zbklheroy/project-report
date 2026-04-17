import { useState, useEffect } from 'react'
import './App.css'

interface Project {
  issueName: string;
  progressDesc: string;
  createDate: string;
  lastUpdDate: string;
  completeDate?: string;
}

function App() {
  const [jsonInput, setJsonInput] = useState<string>('');
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedWeek, setSelectedWeek] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  // 生成周选项
  const [weekOptions, setWeekOptions] = useState<{ value: string; label: string }[]>([]);

  useEffect(() => {
    // 生成最近12周的选项
    const options = [];
    const today = new Date();
    
    for (let i = 0; i < 12; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() - i * 7);
      const weekStart = new Date(date);
      weekStart.setDate(date.getDate() - date.getDay() + 1); // 周一
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekStart.getDate() + 6); // 周日
      
      const weekStr = `${weekStart.getFullYear()}-${String(weekStart.getMonth() + 1).padStart(2, '0')}-${String(weekStart.getDate()).padStart(2, '0')} 至 ${weekEnd.getFullYear()}-${String(weekEnd.getMonth() + 1).padStart(2, '0')}-${String(weekEnd.getDate()).padStart(2, '0')}`;
      options.push({ value: weekStart.toISOString(), label: weekStr });
    }
    
    setWeekOptions(options);
    if (options.length > 0) {
      setSelectedWeek(options[0].value);
    }
  }, []);

  // 分析JSON数据
  const analyzeJson = () => {
    setLoading(true);
    setError('');
    
    try {
      const parsedData = JSON.parse(jsonInput);
      
      if (parsedData.status === 'success' && parsedData.resultObject && parsedData.resultObject.results) {
        const extractedProjects: Project[] = parsedData.resultObject.results.map((item: any) => ({
          issueName: item.issueName || '',
          progressDesc: item.progressDesc || '',
          createDate: item.createDate || '',
          lastUpdDate: item.lastUpdDate || '',
          completeDate: item.completeDate || undefined
        }));
        
        setProjects(extractedProjects);
      } else {
        setError('无效的JSON格式，请确保数据结构正确');
      }
    } catch (err) {
      setError('JSON解析失败，请检查输入格式');
    } finally {
      setLoading(false);
    }
  };

  // 按周筛选项目
  const filterProjectsByWeek = (projects: Project[], weekStartStr: string) => {
    const weekStart = new Date(weekStartStr);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);
    
    return projects.filter(project => {
      const projectDate = project.completeDate ? new Date(project.completeDate) : new Date(project.lastUpdDate);
      return projectDate >= weekStart && projectDate <= weekEnd;
    });
  };

  // 示例JSON数据
  const sampleJson = `{
    "status": "success",
    "resultCode": "success",
    "resultObject": {
      "results": [{
        "createDate": "2026-03-24 15:46:30",
        "createUserCode": "vivian.teng",
        "createUserName": "Vivian滕云",
        "lastUpdDate": "2026-03-26 14:11:00",
        "lastUpdUserCode": "doris.wang",
        "lastUpdUserName": "Doris王佳琪",
        "isDelete": null,
        "issueId": "1460352762402525184",
        "issueName": "支持工单通过后端配置来控制配置报价入口",
        "issueUrl": "https://devops.imile-inc.com/#/rd/productIssue?id=1460352762402525184&issueSn=FMS-856",
        "issueJiraUrl": null,
        "isJiraIssue": 0,
        "productManagerInfos": [{
          "userCode": "vivian.teng",
          "employeeCode": null,
          "userName": "Vivian滕云",
          "userAvatar": "https://wework.qpic.cn/wwpic/124873_NfOju9ZDR_OSwVX_1671696626/0",
          "wxId": null,
          "fsId": null,
          "mobile": null,
          "email": null,
          "position": "产品经理",
          "countryCode": null,
          "departmentId": null,
          "departmentName": null,
          "status": null
        }],
        "businessCounterpartInfos": [{
          "userCode": "lucas.cai",
          "employeeCode": null,
          "userName": "Lucas蔡武彬",
          "userAvatar": "https://wework.qpic.cn/wwpic/953167_KqLiJuDpRaOyUB__1680528731/0",
          "wxId": null,
          "fsId": null,
          "mobile": null,
          "email": null,
          "position": "Assistant Financial Analysis Manager",
          "countryCode": null,
          "departmentId": null,
          "departmentName": null,
          "status": null
        }],
        "uiDesignInfos": [],
        "developInfos": [{
          "userCode": "ekko.wei",
          "employeeCode": null,
          "userName": "Ekko魏俊康",
          "userAvatar": "https://wework.qpic.cn/wwpic3az/413554_XADfU62gREGw2rk_1706287703/0",
          "wxId": null,
          "fsId": null,
          "mobile": null,
          "email": null,
          "position": "JAVA Development Engineer",
          "countryCode": null,
          "departmentId": null,
          "departmentName": null,
          "status": null
        }],
        "frontWebInfos": [{
          "userCode": "caleb.lou",
          "employeeCode": null,
          "userName": "Caleb楼超强",
          "userAvatar": "https://wework.qpic.cn/wwpic/477565_1xnRhBZyQN6mSsx_1678970000/0",
          "wxId": null,
          "fsId": null,
          "mobile": null,
          "email": null,
          "position": "Web Front-end Development Engineer",
          "countryCode": null,
          "departmentId": null,
          "departmentName": null,
          "status": null
        }],
        "testEngineerInfos": [{
          "userCode": "doris.wang",
          "employeeCode": null,
          "userName": "Doris王佳琪",
          "userAvatar": "https://wework.qpic.cn/wwpic/313445_VU1zx2C-QqGjwFI_1688955774/0",
          "wxId": null,
          "fsId": null,
          "mobile": null,
          "email": null,
          "position": "测试工程师",
          "countryCode": null,
          "departmentId": null,
          "departmentName": null,
          "status": null
        }],
        "itSupportInfos": [{
          "userCode": "yiqi.cao",
          "employeeCode": null,
          "userName": null,
          "userAvatar": null,
          "wxId": null,
          "fsId": null,
          "mobile": null,
          "email": null,
          "position": null,
          "countryCode": null,
          "departmentId": null,
          "departmentName": null,
          "status": null
        }],
        "leaderInfos": [],
        "stakeholderInfos": [],
        "relatedUsersInfos": [],
        "relatedUsersCodes": [],
        "followUserInfos": [],
        "followUserCodes": [],
        "functionUserInfos": [],
        "progress": "RELEASED",
        "progressDesc": "已发布",
        "progressClass": "rgb(34, 197, 94)",
        "statusStageCode": "NORMAL_END_STAGE",
        "complexRate": null,
        "complexRateDesc": null,
        "priorityLevel": 3,
        "priorityLevelDesc": "P2",
        "pendingStartDate": null,
        "pendingCompleteDate": "2026-03-31",
        "planReviewDate": null,
        "planTechSchemeReviewDate": null,
        "planTestCaseReviewDate": null,
        "planJointDebugDate": null,
        "planTestStartDate": null,
        "planReleaseDate": "2026-03-26",
        "planBusinessAcceptanceDate": null,
        "planPauseUntilDate": null,
        "relatedIssues": null,
        "isFollower": 0,
        "issueSn": "FMS-856",
        "estimatedPersonDay": 3,
        "reviewDetail": null,
        "countryCode": "HUN",
        "countryCodes": ["HUN"],
        "reviewDate": null,
        "systemId": "10501",
        "systemName": "FMS重构",
        "businessCode": "FMSYSTEM",
        "businessName": "财务管理",
        "planInfo": {
          "id": "1450856257538969601",
          "planName": "FMS_v4.7.0",
          "planUrl": "https://devops.imile-inc.com/#/rd/sprint/list/1450856257538969601",
          "isLocked": 0,
          "isEditPermission": false
        },
        "planId": "1450856257538969601",
        "planName": "FMS_v4.7.0",
        "taskCnt": 0,
        "labelCodes": [],
        "labelNames": [],
        "opStatusTimeDTO": {
          "totalTime": "总耗时：1天22小时24分钟20秒",
          "detail": [{
            "progress": "PENDING_INTERVENTIONS",
            "title": "待介入",
            "description": "2026-03-24 15:46:30",
            "opUserName": "Vivian滕云",
            "nextDate": "2026-03-24T15:46:40.000+08:00"
          }, {
            "progress": "UNDER_SOLUTION",
            "title": "方案中",
            "description": "2026-03-24 15:46:40",
            "opUserName": "Vivian滕云",
            "nextDate": "2026-03-24T15:46:43.000+08:00"
          }, {
            "progress": "REVIEWED",
            "title": "评审中",
            "description": "2026-03-24 15:46:43",
            "opUserName": "Vivian滕云",
            "nextDate": "2026-03-24T15:46:54.000+08:00"
          }, {
            "progress": "TO_BE_DEVELOPED",
            "title": "待开发",
            "description": "2026-03-24 15:46:54",
            "opUserName": "Vivian滕云",
            "nextDate": "2026-03-25T11:31:47.000+08:00"
          }, {
            "progress": "UNDER_DEVELOPMENT",
            "title": "开发中",
            "description": "2026-03-25 11:31:47",
            "opUserName": "Ekko魏俊康",
            "nextDate": "2026-03-25T11:32:43.000+08:00"
          }, {
            "progress": "SUBMIT_TEST",
            "title": "转提测",
            "description": "2026-03-25 11:32:43",
            "opUserName": "Caleb楼超强",
            "nextDate": "2026-03-25T11:43:19.000+08:00"
          }, {
            "progress": "UNDER_TEST",
            "title": "测试中",
            "description": "2026-03-25 11:43:19",
            "opUserName": "Doris王佳琪",
            "nextDate": "2026-03-25T16:27:09.000+08:00"
          }, {
            "progress": "PM_INSPECT",
            "title": "产品验收中",
            "description": "2026-03-25 16:27:09",
            "opUserName": "Doris王佳琪",
            "nextDate": "2026-03-25T17:06:00.000+08:00"
          }, {
            "progress": "TO_BE_RELEASED",
            "title": "待发布",
            "description": "2026-03-25 17:06:00",
            "opUserName": "Vivian滕云",
            "nextDate": "2026-03-26T14:11:00.000+08:00"
          }, {
            "progress": "RELEASED",
            "title": "已发布",
            "description": "2026-03-26 14:11:00",
            "opUserName": "Doris王佳琪",
            "nextDate": "2026-03-26T14:11:00.000+08:00"
          }]
        },
        "isTechnical": 0,
        "isRequireTrainer": 0,
        "executorUserCode": null,
        "weeklyReportRemark": null,
        "forProject": 0,
        "projectId": null,
        "milestoneId": null,
        "isStaging": 0,
        "deleteReason": null,
        "workflowId": "1458576651792371713",
        "workflowName": "标准工作流",
        "rejectMaterial": null,
        "goalStatus": null,
        "goalStatusDesc": null,
        "goalStatusClass": null,
        "isCompleteGoalStatus": false,
        "masterLine": "COUNTRY_LINE",
        "masterLineDesc": "国家线",
        "countryLine": "HUN",
        "countryLineList": ["HUN"],
        "countryLineName": "匈牙利",
        "industryLine": "",
        "industryLineList": null,
        "industryLineName": null,
        "businessSatisfiedAvgScore": null,
        "responseTime": null,
        "productAcceptanceTime": "2026-03-25 17:06:00",
        "businessAcceptanceTime": null,
        "productStageEnd": "2026-03-24 15:46:54",
        "rdStageEnd": "2026-03-25 11:43:19",
        "testStageEnd": "2026-03-25 16:27:09",
        "completeDate": "2026-03-26 14:11:00",
        "haveReleasePer": false,
        "source": "NORMAL",
        "sourceDesc": "正常创建",
        "backendRangeTime": {
          "startDate": "2026-03-25T00:00:00.000+08:00",
          "endDate": "2026-03-25T00:00:00.000+08:00",
          "overdueType": "COMPLETED_OR_NOT_OVERDUE",
          "statusList": [100],
          "monthLabel": "2026-03"
        },
        "frontendRangeTime": {
          "startDate": "2026-03-25T00:00:00.000+08:00",
          "endDate": "2026-03-27T00:00:00.000+08:00",
          "overdueType": "COMPLETED_OR_NOT_OVERDUE",
          "statusList": [100],
          "monthLabel": "2026-03"
        },
        "testRangeTime": {
          "startDate": "2026-03-25T00:00:00.000+08:00",
          "endDate": "2026-03-25T00:00:00.000+08:00",
          "overdueType": "COMPLETED_OR_NOT_OVERDUE",
          "statusList": [100, 100],
          "monthLabel": "2026-03"
        },
        "uiRangeTime": null,
        "lastRemark": null,
        "progressExpandInfo": null,
        "rdUserCodes": ["caleb.lou", "ekko.wei"],
        "finalPlanCompleteDate": "2026-03-26T00:00:00.000+08:00",
        "workUserCodes": ["caleb.lou", "vivian.teng", "ekko.wei", "doris.wang"]
      }],
      "pagination": {
        "showCount": 20,
        "totalPage": 33,
        "totalResult": 649,
        "currentPage": 2,
        "scrollId": null
      }
    },
    "message": "",
    "traceId": "Ignored_Trace",
    "requestToken": "1469067785282973697"
  }`;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">项目报告输出</h1>
        
        {/* JSON数据输入区域 */}
        <div className="bg-white shadow rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">JSON数据输入</h2>
          <div className="mb-4">
            <textarea
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={10}
              placeholder="请输入JSON格式的项目数据..."
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
            />
          </div>
          <div className="flex space-x-4">
            <button
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              onClick={analyzeJson}
              disabled={loading}
            >
              {loading ? '分析中...' : '分析数据'}
            </button>
            <button
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
              onClick={() => setJsonInput(sampleJson)}
            >
              加载示例数据
            </button>
            <button
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
              onClick={() => setJsonInput('')}
            >
              清空
            </button>
          </div>
          {error && (
            <div className="mt-4 text-red-600">{error}</div>
          )}
        </div>
        
        {/* 按周搜索控件 */}
        {projects.length > 0 && (
          <div className="bg-white shadow rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">按周搜索</h2>
            <div className="w-full max-w-md">
              <select
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={selectedWeek}
                onChange={(e) => setSelectedWeek(e.target.value)}
              >
                {weekOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
        
        {/* 结果展示区域 */}
        {projects.length > 0 && (
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">项目进度列表</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      项目名
                    </th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      进度状态
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filterProjectsByWeek(projects, selectedWeek).map((project, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {project.issueName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-right">
                        {project.progressDesc}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filterProjectsByWeek(projects, selectedWeek).length === 0 && (
              <div className="mt-4 text-center text-gray-500">
                该周无项目数据
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default App