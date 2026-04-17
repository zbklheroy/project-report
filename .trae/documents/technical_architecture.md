## 1. Architecture Design
```mermaid
graph TD
  A[前端界面] --> B[React组件]
  B --> C[数据处理逻辑]
  C --> D[JSON解析]
  C --> E[周数据筛选]
  C --> F[结果展示]
```

## 2. Technology Description
- Frontend: React@18 + tailwindcss@3 + vite
- Initialization Tool: vite-init
- Backend: None (纯前端实现)
- Database: 无 (使用内存存储)

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 首页，包含所有功能 |

## 4. API Definitions (if backend exists)
- 不适用

## 5. Server Architecture Diagram (if backend exists)
- 不适用

## 6. Data Model (if applicable)
### 6.1 Data Model Definition
```mermaid
graph LR
  A[项目数据] --> B[项目基本信息]
  A --> C[进度信息]
  A --> D[时间信息]
  A --> E[用户信息]
```

### 6.2 Data Definition Language
- 不适用