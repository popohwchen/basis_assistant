import numpy as np
import pandas as pd
from typing import Dict, List, Optional, Tuple
from datetime import datetime

class BacktestEngine:
    """
    Core backtesting engine for long-short strategy
    
    Long side: Index enhancement
    Short side: Index futures hedging (2 far-month contracts at 50% each)
    Strategy: Basis spread trading - adjust positions when annualized basis is in certain ranges
    """
    
    def __init__(self):
        self.initial_capital = 10_000_000  # 1000万初始资金
        self.risk_free_rate = 0.03  # 3% annual risk-free rate
    
    def backtest(
        self,
        data: List[Dict],
        index: str,
        long_weight: int,
        short_contracts: int,
        short_ratio: int,
        basis_range_min: int,
        basis_range_max: int
    ) -> Dict:
        """
        Run backtest with given parameters
        
        Args:
            data: Market data list
            index: Index name
            long_weight: Long position weight (0-100)
            short_contracts: Number of futures contracts
            short_ratio: Ratio for each contract (%)
            basis_range_min: Min annualized basis (basis points)
            basis_range_max: Max annualized basis (basis points)
        
        Returns:
            Backtest results dictionary
        """
        if not data:
            return self._create_empty_result()
        
        # Prepare data
        df = pd.DataFrame(data)
        df['date'] = pd.to_datetime(df['date'])
        df = df.sort_values('date').reset_index(drop=True)
        
        # Initialize portfolio
        dates = df['date'].tolist()
        closes = df['close'].tolist()
        
        # Calculate returns
        returns = np.diff(closes) / np.array(closes[:-1])
        returns = np.concatenate([[0], returns])
        
        # Calculate metrics
        cumulative_returns = np.cumprod(1 + returns) - 1
        
        # Simulate basis and position changes
        basis_spread = self._calculate_basis(closes, dates, short_contracts)
        long_positions = self._get_position_changes(basis_spread, long_weight, basis_range_min, basis_range_max)
        
        # Calculate performance metrics
        strategy_returns = returns * (long_weight / 100) - returns * (short_ratio / 100)
        strategy_cumulative = np.cumprod(1 + strategy_returns) - 1
        
        total_return = float((1 + strategy_cumulative[-1] - 1) * 100)
        days = len(dates)
        years = days / 252
        annual_return = float(((1 + total_return/100) ** (1/years) - 1) * 100) if years > 0 else 0
        
        # Sharpe Ratio
        daily_returns = strategy_returns
        excess_returns = daily_returns - self.risk_free_rate / 252
        sharpe_ratio = float(np.sqrt(252) * np.mean(excess_returns) / (np.std(excess_returns) + 1e-6))
        
        # Max Drawdown
        running_max = np.maximum.accumulate(1 + strategy_cumulative)
        drawdown = (1 + strategy_cumulative) / running_max - 1
        max_drawdown = float(np.min(drawdown) * 100)
        
        return {
            'dates': [d.strftime('%Y-%m-%d') for d in dates],
            'cumulative_returns': [float(x * 100) for x in strategy_cumulative],
            'benchmark_returns': [float(x * 100) for x in cumulative_returns],
            'basis_spread': [float(x) for x in basis_spread],
            'long_position': [float(x) for x in long_positions],
            'short_contracts': [int(short_contracts)] * len(dates),
            'total_return': total_return,
            'annual_return': annual_return,
            'sharpe_ratio': sharpe_ratio,
            'max_drawdown': max_drawdown,
        }
    
    def _calculate_basis(self, closes: List[float], dates: List, contracts: int) -> np.ndarray:
        """
        Calculate annualized basis spread
        Basis = (Futures Price - Spot Price) / Spot Price * 365 / Days to Maturity * 10000
        """
        # Simplified basis calculation
        # In real scenario, fetch actual futures prices
        basis = np.zeros(len(closes))
        
        for i in range(1, len(closes)):
            if closes[i-1] != 0:
                # Simulate basis from price changes
                price_change = (closes[i] - closes[i-1]) / closes[i-1]
                # Assume futures lead spot by small amount (basis compression/expansion)
                simulated_futures = closes[i-1] * (1 + price_change * 1.02)
                basis_pct = (simulated_futures - closes[i-1]) / closes[i-1]
                # Annualized (assume 90 days to maturity)
                basis[i] = basis_pct * 365 / 90 * 10000
            else:
                basis[i] = basis[i-1]
        
        return basis
    
    def _get_position_changes(
        self,
        basis_spread: np.ndarray,
        initial_weight: int,
        basis_min: int,
        basis_max: int
    ) -> np.ndarray:
        """
        Adjust long position weight based on basis spread
        """
        positions = np.full(len(basis_spread), initial_weight, dtype=float)
        
        for i in range(len(basis_spread)):
            if basis_spread[i] < basis_min:
                # Basis too low - reduce long position
                positions[i] = max(50, initial_weight - 20)
            elif basis_spread[i] > basis_max:
                # Basis too high - increase long position
                positions[i] = min(100, initial_weight + 20)
            else:
                positions[i] = initial_weight
        
        return positions
    
    def _create_empty_result(self) -> Dict:
        """Create empty backtest result"""
        return {
            'dates': [],
            'cumulative_returns': [],
            'benchmark_returns': [],
            'basis_spread': [],
            'long_position': [],
            'short_contracts': [],
            'total_return': 0.0,
            'annual_return': 0.0,
            'sharpe_ratio': 0.0,
            'max_drawdown': 0.0,
        }
