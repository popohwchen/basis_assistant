# Basis Assistant - 多空策略回测助手

![license](https://img.shields.io/badge/license-MIT-green)
![version](https://img.shields.io/badge/version-0.1.0-blue)

## 项目简介

一个网页版的多空策略回测小助手，支持中国市场的主要指数（中证500、沪深300、中证1000、深证50），帮助量化交易者快速验证和优化长短策略。

### 核心特性

- **多头策略**：指数增强策略
- **空头策略**：股指期货对冲（默认2张远月合约各50%配置）
- **基差交易**：当年化基差在设定区间时，自动调整头寸或Beta敞口
- **实时数据**：自动获取日频行情数据
- **可视化分析**：完整的回测结果展示和性能指标

## 技术栈

### 前端
- React 18 + TypeScript
- Ant Design (UI组件库)
- ECharts (数据可视化)
- Axios (HTTP客户端)

### 后端
- Python 3.8+
- FastAPI (Web框架)
- Pandas / NumPy (数据处理)
- AKShare / Tushare (数据源)

### 回测引擎
- 自定义Python回测框架
- 支持多种性能指标计算

## 项目结构

```
basis_assistant/
├── frontend/                 # React前端应用
│   ├── public/
│   ├── src/
│   │   ├── components/      # React组件
│   │   ├── App.tsx
│   │   ├── index.tsx
│   │   └── ...
│   ├── package.json
│   └── tsconfig.json
├── backend/                  # FastAPI后端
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

## 快速开始

### 前置条件
- Node.js 16+
- Python 3.8+
- pip

### 后端设置

```bash
cd backend
pip install -r requirements.txt
python main.py
```

后端服务将在 `http://localhost:8000` 上运行

### 前端设置

```bash
cd frontend
npm install
npm start
```

前端应用将在 `http://localhost:3000` 上开启

## API 端点

### 回测接口
```
POST /api/backtest
```
运行策略回测，返回性能指标和历史数据。

**请求示例：**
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
获取指定索引的最新市场数据。

## 策略说明

### 基差交易逻辑

策略通过监控年化基差来动态调整头寸：

- **基差低于下限**：基差被低估，减少多头敞口或增加空头对冲
- **基差正常**：保持初始配置
- **基差高于上限**：基差被高估，增加多头敞口或减少空头对冲

### 风险管理

- 支持自定义初始头寸权重
- 支持自定义基差触发范围
- 自动计算最大回撤和夏普比率

## 性能指标

- **总收益率**：策略的累计收益
- **年化收益率**：按年度标准化的收益
- **夏普比率**：风险调整后的收益
- **最大回撤**：策略的最大亏损幅度

## 配置说明

### 指数选择
- CSI500: 中证500
- HS300: 沪深300
- CSI1000: 中证1000
- SZ50: 深证50

### 参数设置
- **多头初始权重**：初始多头头寸权重（0-100%）
- **空头合约数**：股指期货对冲合约数
- **单合约配置比例**：每张合约的权重配置
- **年化基差范围**：触发头寸调整的基差范围

## 使用示例

1. 打开 `http://localhost:3000`
2. 在"策略配置"页面填入参数
3. 点击"运行回测"
4. 在"回测结果"页面查看可视化结果

## 许可证

MIT License

## 作者

Basis Assistant Team

## 贡献

欢迎提交Issue和Pull Request！
