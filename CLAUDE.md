# CLAUDE.md

本文件为 Claude Code (claude.ai/code) 在此代码库中工作时提供指导。

## 项目概述

Basis Assistant 是一个基于网页的多空策略回测工具，支持中国主要指数（CSI500、HS300、CSI1000、SZ50）。它帮助量化交易者快速验证和优化多空策略。

### 核心特性
- **多头策略**：指数增强策略
- **空头策略**：股指期货对冲（默认2张远月合约各50%配置）
- **基差交易**：当年化基差在指定区间内时，自动调整头寸
- **实时数据**：自动获取日频市场数据
- **可视化**：完整回测结果可视化和绩效指标

## 架构

### 前端 (React + TypeScript)
- 位于 `/frontend/` 目录
- 基于 React 18 + TypeScript 构建
- UI 组件库: Ant Design
- 数据可视化: ECharts 通过 echarts-for-react
- HTTP 客户端: Axios
- 路由: 标准 React Router 模式

### 后端 (Python + FastAPI)
- 位于 `/backend/` 目录
- 框架: FastAPI
- 数据处理: Pandas, NumPy
- 环境: Python 3.8+

### 回测引擎
- 位于 `/backtest_engine/` 目录
- 自定义 Python 回测框架
- 支持各种绩效指标计算

## 项目结构

```
basis_assistant/
├── frontend/                 # React 前端应用程序
│   ├── public/
│   ├── src/
│   │   ├── components/      # React 组件
│   │   ├── App.tsx          # 主应用程序组件
│   │   ├── index.tsx
│   │   └── ...
│   ├── package.json
│   └── tsconfig.json
├── backend/                  # FastAPI 后端
│   ├── api/
│   │   └── routes/
│   ├── services/            # 业务逻辑
│   ├── schemas.py           # 数据模型
│   ├── main.py
│   └── requirements.txt
├── backtest_engine/         # 回测引擎核心
│   ├── core.py
│   └── __init__.py
└── README.md
```

## API 接口

### 回测接口
```
POST /api/backtest
```
运行策略回测并返回绩效指标和历史数据。

请求示例：
```json
{
  "index": "CSI500",
  "longWeight": 100,
  "shortContracts": 2,
  "shortRatio": 50,
  "basisRangeMin": -200,
  "basisRangeMax": 200,
  "startDate": "2022-01-01",
  "endDate": "2024-12-31"
}
```

### 数据获取接口
```
POST /api/fetch-data
```
获取指定指数的最新市场数据。

## 常用开发命令

### 后端安装与运行
```bash
cd backend
pip install -r requirements.txt
python main.py
```
后端服务运行在 `http://localhost:8000`

### 前端安装与运行
```bash
cd frontend
npm install
npm start
```
前端应用程序运行在 `http://localhost:3000`

### 后端测试
```bash
# 在 backend 目录下
pip install pytest
pytest tests/  # 如果存在测试
```

### 前端测试
```bash
# 在 frontend 目录下
npm test
```

### 生产环境构建
```bash
# 前端
cd frontend
npm run build

# 后端
# 使用 uvicorn 和生产环境设置
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
```

## 环境配置

将 `.env.example` 复制为 `.env` 并配置：
- BACKEND_HOST=localhost
- BACKEND_PORT=8000
- FRONTEND_PORT=3000
- RISK_FREE_RATE=0.03
- INITIAL_CAPITAL=10000000

## 关键组件

### 后端服务
- `services/backtest_service.py`：处理回测逻辑
- `services/data_service.py`：管理市场数据（当前使用模拟数据）
- `backtest_engine/core.py`：核心回测算法实现

### 前端组件
- `components/StrategyConfig.tsx`：策略参数配置界面
- `components/BacktestResults.tsx`：回测结果可视化
- `components/DataManager.tsx`：数据管理界面

## 开发流程

1. 启动后端服务器：`cd backend && python main.py`
2. 启动前端服务器：`cd frontend && npm start`
3. 在 `http://localhost:3000` 访问应用程序
4. 在 "策略配置" 中配置策略参数
5. 运行回测并在 "回测结果" 中查看结果

## 策略逻辑

### 基差交易逻辑
策略监控年化基差以动态调整头寸：
- **基差低于最小值**：基差被低估，减少多头敞口或增加空头对冲
- **正常基差**：保持初始配置
- **基差高于最大值**：基差被高估，增加多头敞口或减少空头对冲

### 风险管理
- 可定制的初始头寸权重
- 可定制的基差触发范围
- 自动计算最大回撤和夏普比率