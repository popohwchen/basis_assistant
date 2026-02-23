from fastapi import APIRouter
from schemas import BacktestRequest, BacktestResponse
from services.backtest_service import BacktestService
import json

router = APIRouter()
backtest_service = BacktestService()

@router.post("/backtest", response_model=BacktestResponse)
async def run_backtest(request: BacktestRequest):
    """
    Run backtest with given strategy parameters
    """
    result = backtest_service.run_backtest(
        index=request.index,
        long_weight=request.longWeight,
        short_contracts=request.shortContracts,
        short_ratio=request.shortRatio,
        basis_range_min=request.basisRangeMin,
        basis_range_max=request.basisRangeMax,
        start_date=request.startDate,
        end_date=request.endDate
    )
    return result
