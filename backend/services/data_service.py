import pandas as pd
import numpy as np
from typing import List, Dict, Optional
from datetime import datetime, timedelta

class DataService:
    def __init__(self):
        self.index_symbols = {
            'CSI500': 'H11014',
            'HS300': 'H00300',
            'CSI1000': 'H11016',
            'SZ50': 'H00025'
        }
        self.futures_symbols = {
            'CSI500': 'IC',
            'HS300': 'IF',
            'CSI1000': 'IC',
            'SZ50': 'IH'
        }
    
    def fetch_market_data(
        self,
        indices: List[str],
        start_date: Optional[str] = None,
        end_date: Optional[str] = None
    ) -> List[Dict]:
        """
        Fetch daily market data for indices and futures (mock data)
        """
        if not end_date:
            end_date = datetime.now().strftime('%Y-%m-%d')
        if not start_date:
            start_date = (datetime.now() - timedelta(days=252)).strftime('%Y-%m-%d')
        
        result = []
        start_dt = datetime.strptime(start_date, '%Y-%m-%d')
        end_dt = datetime.strptime(end_date, '%Y-%m-%d')
        
        # Generate mock data
        for index in indices:
            current_price = {'CSI500': 4000, 'HS300': 3000, 'CSI1000': 5000, 'SZ50': 2500}.get(index, 3000)
            futures_price = current_price * 1.02  # 期货价格通常比现货高一点
            current_date = start_dt
            day_count = 0
            
            while current_date <= end_dt:
                # Skip weekends
                if current_date.weekday() >= 5:
                    current_date += timedelta(days=1)
                    continue
                
                # Simulate price movement
                daily_return = np.random.normal(0.0005, 0.012)
                current_price = current_price * (1 + daily_return)
                # 期货价格同步变化，但基差会有所波动
                futures_price = current_price * (1 + daily_return * 1.01) * (1 + np.random.normal(0, 0.002))
                
                # Calculate basis (annualized)
                basis_pct = (futures_price - current_price) / current_price
                # 按90天到期计算年化基差
                annualized_basis = basis_pct * 365 / 90 * 10000
                
                result.append({
                    'index': index,
                    'date': current_date.strftime('%Y-%m-%d'),
                    'close': round(current_price, 2),
                    'open': round(current_price * 0.98, 2),
                    'high': round(current_price * 1.01, 2),
                    'low': round(current_price * 0.97, 2),
                    'volume': int(np.random.normal(1000000, 100000)),
                    'futures_price': round(futures_price, 2),
                    'basis': round(annualized_basis, 2),
                })
                
                current_date += timedelta(days=1)
                day_count += 1
        
        return result
