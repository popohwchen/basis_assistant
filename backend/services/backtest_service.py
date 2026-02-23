import pandas as pd
import numpy as np
from typing import List, Dict, Optional
from datetime import datetime
from backtest_engine.core import BacktestEngine
from services.data_service import DataService

class BacktestService:
    def __init__(self):
        self.data_service = DataService()
        self.engine = BacktestEngine()
    
    def run_backtest(
        self,
        index: str,
        long_weight: int,
        short_contracts: int,
        short_ratio: int,
        basis_range_min: int,
        basis_range_max: int,
        start_date: str,
        end_date: str
    ):
        """
        Run backtest with given parameters
        """
        # Get data
        data = self.data_service.fetch_market_data(
            indices=[index],
            start_date=start_date,
            end_date=end_date
        )
        
        # Run backtest engine
        result = self.engine.backtest(
            data=data,
            index=index,
            long_weight=long_weight,
            short_contracts=short_contracts,
            short_ratio=short_ratio,
            basis_range_min=basis_range_min,
            basis_range_max=basis_range_max
        )
        
        return result
