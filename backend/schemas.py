from pydantic import BaseModel
from typing import Optional, List
from datetime import date

class BacktestRequest(BaseModel):
    index: str  # CSI500, HS300, CSI1000, SZ50
    longWeight: Optional[int] = 100
    shortContracts: int = 2
    shortRatio: int = 50
    basisRangeMin: int = -200
    basisRangeMax: int = 200
    startDate: str
    endDate: str

class BacktestResponse(BaseModel):
    dates: List[str]
    cumulative_returns: List[float]
    benchmark_returns: List[float]
    basis_spread: List[float]
    long_position: List[float]
    short_contracts: List[int]
    total_return: float
    annual_return: float
    sharpe_ratio: float
    max_drawdown: float

class DataFetchRequest(BaseModel):
    indices: List[str] = ["CSI500", "HS300", "CSI1000", "SZ50"]
    start_date: Optional[str] = None
    end_date: Optional[str] = None
