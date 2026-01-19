from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from ..config import settings
from ..models import Certification

router = APIRouter()

@router.post('/readiness')

def readiness(user_id: int = 1, score: float = 0.8, db: Session = Depends(get_db)):
    granted = score >= settings.READINESS_THRESHOLD
    pdf_path = None
    if granted:
        try:
            from reportlab.lib.pagesizes import A4
            from reportlab.pdfgen import canvas
            pdf_path = f"/tmp/cert-user{user_id}.pdf"
            c = canvas.Canvas(pdf_path, pagesize=A4)
            c.setFont('Helvetica-Bold', 20)
            c.drawString(72,760,'Deployable Readiness Certificate')
            c.setFont('Helvetica', 12)
            c.drawString(72,720,f'User ID: {user_id}')
            c.drawString(72,700,f'Readiness Score: {score:.2f}')
            c.drawString(72,680,'Status: GRANTED')
            c.showPage(); c.save()
        except Exception:
            pdf_path = None
    db.add(Certification(user_id=user_id, readiness_score=score, granted=granted, pdf_path=pdf_path)); db.commit()
    return { 'granted': granted, 'readiness_score': score, 'pdf_path': pdf_path }
