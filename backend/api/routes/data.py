from fastapi import APIRouter
from schemas import DataFetchRequest
from services.data_service import DataService

router = APIRouter()
data_service = DataService()

@router.post("/fetch-data")
async def fetch_data(request: DataFetchRequest):
    """
    Fetch real-time daily market data for specified indices
    """
    result = data_service.fetch_market_data(
        indices=request.indices,
        start_date=request.start_date,
        end_date=request.end_date
    )
    return {"data": result}
