"""영양성분 xlsx → JSON 변환 스크립트 (1회 실행)"""
import json
from pathlib import Path
import openpyxl

XLSX_PATH = Path(__file__).parent.parent / "data" / "음식DB_선택컬럼_결측0대체.xlsx"
JSON_PATH = Path(__file__).parent.parent / "data" / "nutrition.json"


def convert():
    wb = openpyxl.load_workbook(XLSX_PATH, read_only=True)
    ws = wb.active

    headers = [cell.value for cell in ws[1]]
    key_map = {
        "식품대분류명": "category",
        "대표식품명": "name",
        "식품중분류명": "sub_category",
        "식품소분류명": "sub_category2",
        "영양성분함량기준량": "serving_size",
        "에너지(kcal)": "calories",
        "수분(g)": "water",
        "단백질(g)": "protein",
        "지방(g)": "fat",
        "회분(g)": "ash",
        "탄수화물(g)": "carbs",
        "당류(g)": "sugar",
        "식이섬유(g)": "fiber",
        "나트륨(mg)": "sodium",
    }

    data = []
    for row in ws.iter_rows(min_row=2, values_only=True):
        item = {}
        for header, value in zip(headers, row):
            key = key_map.get(header, header)
            item[key] = value if value is not None else 0
        data.append(item)

    wb.close()

    with open(JSON_PATH, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

    print(f"변환 완료: {len(data)}건 → {JSON_PATH}")


if __name__ == "__main__":
    convert()
