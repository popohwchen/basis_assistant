# Basis Assistant - Multi-Strategy Backtesting Tool

## Project Overview
A web-based long-short strategy backtesting assistant supporting Chinese stock indices (CSI500, HS300, CSI1000, SZ50) with:
- Index enhancement on the long side
- Index futures hedging on the short side (default: 2 far-month contracts at 50% each)
- Automatic daily market data fetching
- Basis spread trading strategy (adjust positions/beta exposure when annualized basis is in certain ranges)

## Tech Stack
- **Frontend**: React + TypeScript + ECharts
- **Backend**: Python + FastAPI
- **Data Source**: AKShare/Tushare for real-time daily quotes
- **Backtesting Engine**: Custom Python-based engine

## Project Structure
```
basis_assistant/
├── frontend/          # React web application
├── backend/           # Python FastAPI backend
├── backtest_engine/   # Backtesting engine core
└── README.md
```

## Checklist
- [x] Create project structure
- [x] Setup frontend (React + TypeScript)
- [x] Setup backend (FastAPI)
- [x] Implement backtesting engine
- [x] Implement data fetching service
- [x] Create strategy configuration UI
- [x] Implement backtesting results visualization

## Project Status

### Completed
1. **Frontend Setup**
   - React 18 + TypeScript configuration
   - Components: StrategyConfig, BacktestResults, DataManager
   - Ant Design UI integration
   - ECharts visualization

2. **Backend Setup**
   - FastAPI application structure
   - API routes for backtest and data fetching
   - Service layer for business logic
   - Data models with Pydantic

3. **Backtesting Engine**
   - Core engine with long-short strategy support
   - Basis spread calculation
   - Performance metrics (Sharpe, Drawdown, etc.)
   - Position management

4. **Configuration**
   - Environment setup files
   - VS Code workspace settings
   - Development tasks

## Next Steps
1. Install dependencies: `pip install -r requirements.txt` (backend), `npm install` (frontend)
2. Start backend: `python main.py` in backend folder
3. Start frontend: `npm start` in frontend folder
4. Access application at `http://localhost:3000`
